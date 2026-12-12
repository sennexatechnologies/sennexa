import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import {
  categories,
  filterProjects,
  projectPages,
  projectPath,
  projects,
  publishedProjects,
  selectedCategories,
} from "../src/projects.ts";

test("portfolio categories match the real deliverables without duplicating projects", () => {
  const expected = {
    "website-development": ["ga-okumu"],
    "website-redesign": ["baduz"],
    "branding-identity": [],
    "corporate-documents": ["baduz"],
    "business-materials": ["ga-okumu"],
    "graphic-design": [],
    "digital-solutions": ["baduz"],
    "concept-experimental": [],
  };
  for (const { id } of categories) {
    assert.deepEqual(
      filterProjects(projects, [id]).map((project) => project.id),
      expected[id],
    );
  }
  assert.deepEqual(
    filterProjects(projects, ["website-redesign", "corporate-documents", "business-materials"]).map(
      (project) => project.id,
    ),
    ["ga-okumu", "baduz"],
  );
});

test("selected categories are recoverable from a shared URL and ignore invalid or repeated values", () => {
  const params = new URLSearchParams(
    "category=business-materials&category=business-materials&category=bad&category=website-redesign",
  );
  assert.deepEqual(selectedCategories(params), ["website-redesign", "business-materials"]);
});

test("the public index and route metadata use only published projects", () => {
  const testCollection = [
    ...projects,
    { ...projects[0], id: "draft-project", publicationStatus: "draft" },
    { ...projects[1], id: "hidden-project", publicationStatus: "unpublished" },
  ];
  assert.deepEqual(filterProjects(testCollection, []), publishedProjects);
  assert.deepEqual(filterProjects(testCollection, ["website-development"]), [projects[0]]);
  assert.deepEqual(
    projectPages.map((page) => page.path),
    publishedProjects.map(projectPath),
  );
  assert.equal(new Set(projectPages.map((page) => page.title)).size, projectPages.length);
});

test("all published project media reference checked-in files", async () => {
  for (const project of publishedProjects) {
    const media = [
      project.coverImage,
      ...(project.gallery ?? []),
      ...(project.media ?? []),
      ...(project.video ? [project.video] : []),
      ...project.deliverables.flatMap(({ thumbnail, mediaAssets }) =>
        thumbnail ? [thumbnail, ...mediaAssets] : mediaAssets,
      ),
    ];
    for (const { src, smaller, poster, captions } of media) {
      for (const file of [src, smaller?.src, poster, captions].filter(Boolean)) {
        await access(new URL(`../public/assets/${file}`, import.meta.url));
      }
    }
  }
});

test("Baduz project includes the original website and paired company-profile editions", () => {
  const baduz = projects.find((project) => project.id === "baduz");
  assert.ok(baduz, "Baduz project is registered");

  const website = baduz.deliverables.find((item) => item.id === "website-redesign");
  assert.ok(website, "Baduz website transformation deliverable exists");
  assert.ok(
    website.mediaAssets.some((item) => item.type === "website-screenshot" && item.view === "before"),
    "original homepage is connected as the before image",
  );
  assert.ok(
    website.mediaAssets.some((item) => item.type === "website-screenshot" && item.view === "desktop"),
    "redesigned homepage remains connected as the desktop image",
  );

  const profile = baduz.deliverables.find((item) => item.id === "company-profile");
  assert.ok(profile, "Baduz company profile deliverable exists");
  assert.ok(
    profile.mediaAssets.some((item) => item.type === "image" && item.comparisonGroup === "before"),
    "original 2017 profile cover is connected",
  );
  assert.ok(
    profile.mediaAssets.some((item) => item.type === "image" && item.comparisonGroup === "after"),
    "redesigned 2026 profile previews are connected",
  );
  assert.ok(
    profile.mediaAssets.some((item) => item.type === "pdf" && item.src.includes("before/old-profile.pdf")),
    "original company profile PDF is available",
  );
  assert.ok(
    !profile.mediaAssets.some((item) => item.type === "pdf" && item.src.includes("after/new-profile.pdf")),
    "2026 PDF remains unpublished until its visible editorial placeholders are resolved",
  );
});

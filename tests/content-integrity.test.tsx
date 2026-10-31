import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { getPublicProfile, getStoredProfile, saveStoredProfile, getResearchItems, saveResearchItem, deleteResearchItem } from "@/lib/contentStore";
import { ContactSection } from "@/components/home/ContactSection";
import { ResearchSection } from "@/components/home/ResearchSection";
import { PerspectivesNewsSection } from "@/components/home/PerspectivesNewsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { doctorProfile } from "@/data/doctorData";

describe("Phase 2 content integrity", () => {
  beforeEach(() => localStorage.clear());

  it("shares persisted prototype content with the public read path while preserving drafts", () => {
    expect(getPublicProfile().perspectives).toHaveLength(0);
    expect(getPublicProfile().domainNews).toHaveLength(0);
    expect(getPublicProfile().testimonials).toHaveLength(0);
    saveStoredProfile({ ...doctorProfile, perspectives: [{ id: "draft", title: "Local draft", excerpt: "", body: "", category: "", tags: [], publicationDate: "", status: "draft" }] });
    expect(getPublicProfile().perspectives).toHaveLength(1);
    expect(getPublicProfile().perspectives[0].status).toBe("draft");
  });

  it("removes known legacy demo records but preserves legitimate records", () => {
    localStorage.setItem("dr_ghosh_admin_content_v1", JSON.stringify({
      ...doctorProfile,
      research: [...doctorProfile.research, { ...doctorProfile.research[0], id: "demo", title: "Demo research" }],
      perspectives: [{ id: "real", title: "Approved draft", excerpt: "", body: "Original content", category: "", tags: [], publicationDate: "", status: "draft" }, { id: "fake", title: "Demo article", excerpt: "", body: "Demo body", category: "", tags: [], publicationDate: "", status: "published" }],
    }));
    const stored = getStoredProfile();
    expect(stored.research.some((item) => item.id === "demo")).toBe(false);
    expect(stored.perspectives.some((item) => item.id === "real")).toBe(true);
    expect(stored.perspectives.some((item) => item.id === "fake")).toBe(false);
    expect(getStoredProfile()).toEqual(stored);
  });

  it("handles malformed storage without fixtures", () => {
    localStorage.setItem("dr_ghosh_admin_content_v2", "not-json");
    expect(getStoredProfile().domainNews).toHaveLength(0);
    expect(getStoredProfile().testimonials).toHaveLength(0);
  });

  it("supports create, read, update, delete within browser-local research CRUD", () => {
    const item = { ...doctorProfile.research[0], id: "local", title: "Local record" };
    saveResearchItem(item);
    expect(getResearchItems().some((record) => record.id === "local")).toBe(true);
    saveResearchItem({ ...item, title: "Updated local record" });
    expect(getResearchItems().find((record) => record.id === "local")?.title).toBe("Updated local record");
    deleteResearchItem("local");
    expect(getResearchItems().some((record) => record.id === "local")).toBe(false);
    expect(getPublicProfile().research.some((record) => record.id === "local")).toBe(false);
  });

  it("preserves administrator-created demonstration publications during verification reads", () => {
    const publication = {
      ...doctorProfile.research[0],
      id: "demo-publication",
      title: "Sample Research Paper — Example 2026",
      journal: "Journal of Clinical Radiology & Diagnostic Imaging (Demo)",
      doi: "10.1000/demo.doi.2026.new",
      status: "published",
    };
    expect(saveResearchItem(publication)).toEqual(publication);
    expect(getResearchItems()).toContainEqual(publication);
  });

  it("preserves multiple publications without overwriting older records", () => {
    const first = { ...doctorProfile.research[0], id: "first-publication", title: "First publication", status: "published" };
    const second = { ...doctorProfile.research[0], id: "second-publication", title: "Second publication", status: "draft" };
    saveResearchItem(first);
    saveResearchItem(second);
    expect(getResearchItems().map((record) => record.id)).toEqual(expect.arrayContaining(["first-publication", "second-publication"]));
  });

  it("renders truthful empty contact and content states", () => {
    render(<ContactSection />);
    expect(screen.getAllByText("Not currently published")).toHaveLength(4);
    expect(screen.getByText("Message delivery unavailable")).toBeDisabled();
    expect(screen.queryByText(/message was sent|delivered/i)).not.toBeInTheDocument();

    const research = render(<ResearchSection />);
    expect(research.queryByText(/DOI:/)).not.toBeInTheDocument();
    expect(research.queryByRole("link", { name: /publication|pdf/i })).not.toBeInTheDocument();
    research.unmount();

    render(<PerspectivesNewsSection />);
    expect(screen.queryByText(/Demo Content|Global Updates|Critical Role/i)).not.toBeInTheDocument();
    render(<TestimonialsSection />);
    expect(screen.queryByText(/Demo Attribution|Professional Feedback/i)).not.toBeInTheDocument();
  });

  it("keeps incomplete publication metadata non-linkable", () => {
    const publication = getPublicProfile().research[0];
    expect(publication.doi.endsWith("..")).toBe(true);
    expect(publication.externalUrl).toBe("");
    expect(publication.pdfUrl).toBe("");
  });
});

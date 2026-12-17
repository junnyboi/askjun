import { describe, expect, it } from "vitest";
import { keywordRoute } from "./keywordRouter";

describe("keywordRouter", () => {
  it("routes email queries to contact response", () => {
    const result = keywordRoute("What's his email?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("contact");
    expect(result!.response).toContain("boh.ze.jun@gmail.com");
  });

  it("routes GitHub queries to github response", () => {
    const result = keywordRoute("Show me his GitHub");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("github");
    expect(result!.response).toContain("github.com/junnyboi");
  });

  it("routes resume queries to cv response", () => {
    const result = keywordRoute("Can I download his resume?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("resume");
    expect(result!.response).toContain("Download CV");
  });

  it("routes handsome queries to easter egg", () => {
    const result = keywordRoute("Is Jun handsome?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("easter_egg");
    expect(result!.response).toContain("gorgeous");
  });

  it("returns null for ambiguous/semantic queries", () => {
    const result = keywordRoute("How does he approach building scalable systems?");
    expect(result).toBeNull();
  });

  it("returns null for conversational queries about experience", () => {
    const result = keywordRoute("Tell me about his work at the gaming company");
    expect(result).toBeNull();
  });

  it("does not treat the employer Bank of Singapore as a location question", () => {
    expect(keywordRoute("What did he do at Bank of Singapore?")).toBeNull();
  });

  it("still routes real location questions", () => {
    const result = keywordRoute("Is he based in Singapore?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("location");
  });

  it("does not name the underlying model when asked what askJun is", () => {
    const result = keywordRoute("What are you?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("self_identification");
    expect(result!.response).not.toMatch(/gpt|gemini|openai|deepseek/i);
  });

  it("reflects the updated Fullstack AI Agent Engineer title and Meta / Manus AI scope", () => {
    const current = keywordRoute("What's his current role?");
    expect(current).not.toBeNull();
    expect(current!.response).toContain("Fullstack AI Agent Engineer at Meta / Manus AI");
    expect(current!.response).toContain("Cue");
    expect(current!.response).toContain("Jev");
    expect(current!.response).toContain("~4,000");
    expect(current!.response).not.toContain("Senior Frontend Software Engineer at Meta");

    const intro = keywordRoute("Who is Jun?");
    expect(intro).not.toBeNull();
    expect(intro!.response).toContain("Fullstack AI Agent Engineer");
    expect(intro!.response).not.toContain("Senior Frontend / Full Stack");
  });

  it("returns the updated 1-page CV description and three-pillar CV skills taxonomy", () => {
    const cv = keywordRoute("Can I download his resume?");
    expect(cv!.response).toContain("1-page PDF");
    expect(cv!.response).not.toContain("2-page PDF");

    const stack = keywordRoute("What's his tech stack?");
    expect(stack!.response).toContain("AI & LLM Agent Systems");
    expect(stack!.response).toContain("Full-Stack & Production Engineering");
    expect(stack!.response).toContain("Forward Deployed Engineering");
    expect(stack!.response).toContain("Dynamic LLM Routing");
    expect(stack!.response).toContain("Go (Golang)");
  });

  it("does not hijack Pitchbook 4.0 or mobile engineering queries with canned routes", () => {
    expect(keywordRoute("Tell me about Pitchbook 4.0 and SuperSolver")).toBeNull();
    expect(keywordRoute("What mobile iOS/Android features did he build at Meta?")).toBeNull();
    expect(keywordRoute("What is his phone number?")?.category).toBe("phone");
  });
});

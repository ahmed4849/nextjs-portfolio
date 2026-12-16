"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  FolderGit2,
  Globe,
  Lock,
  Search,
  Server,
  ShoppingBag,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import type { Project } from "../../lib/content";

const FILTERS = ["All work", "Full stack", "Backend", "Frontend"] as const;
type Filter = (typeof FILTERS)[number];

function category(project: Project): Filter {
  const value = project.category.toLowerCase();
  if (value.includes("frontend")) return "Frontend";
  if (value.includes("backend")) return "Backend";
  return "Full stack";
}

function statusClass(status?: string) {
  const value = (status || "").toLowerCase();
  if (value.includes("live")) return "status-live";
  if (value.includes("progress") || value.includes("personal"))
    return "status-progress";
  if (value.includes("public") || value.includes("company") || value.includes("team"))
    return "status-public";
  return "status-neutral";
}

function ProjectModal({
  project,
  kind,
}: {
  project: Project;
  kind: Filter;
}) {
  return (
    <DialogContent className="project-dialog">
      {project.image && (
        <div className="dialog-screenshot">
          <img
            src={project.image}
            alt={`${project.title} live application preview`}
          />
        </div>
      )}
      <div className="dialog-meta-row">
        <p className="eyebrow">{kind.toUpperCase()} / PROJECT OVERVIEW</p>
        {project.status && (
          <span className={`project-status ${statusClass(project.status)}`}>
            {project.status}
          </span>
        )}
      </div>
      <DialogTitle>{project.title}</DialogTitle>
      <DialogDescription>{project.description}</DialogDescription>
      {project.highlights && project.highlights.length > 0 && (
        <div className="dialog-highlights">
          <h3>Key engineering highlights</h3>
          <ul>
            {project.highlights.map((item) => (
              <li key={item}>
                <Check size={14} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h3>Built with</h3>
        <div className="project-tags">
          {project.stack.split(",").map((tag) => (
            <span key={tag}>{tag.trim()}</span>
          ))}
        </div>
      </div>
      <div className="dialog-actions">
        {project.url && (
          <a
            className="button primary"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live project <ArrowUpRight size={18} />
          </a>
        )}
        {project.repoUrl && (
          <a
            className="button secondary"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub <FolderGit2 size={16} />
          </a>
        )}
        {!project.url && !project.repoUrl && (
          <span className="private-note">
            <Lock size={13} />
            Private codebase — walkthrough available on request
          </span>
        )}
      </div>
    </DialogContent>
  );
}

function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const kind = category(project);
  const stack = project.stack
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return (
    <Dialog>
      <article
        className="featured-card"
        style={{ animationDelay: `${Math.min(index, 4) * 60}ms` }}
      >
        <DialogTrigger asChild>
          <button
            className="featured-frame"
            aria-label={`Inspect ${project.title} details`}
          >
            <div className="browser-bar">
              <div className="browser-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className="browser-label">
                {String(index + 1).padStart(2, "0")} / {kind.toUpperCase()}
              </span>
              {project.status && (
                <span
                  className={`project-status ${statusClass(project.status)}`}
                >
                  {project.status}
                </span>
              )}
            </div>
            <div className="browser-viewport">
              <img
                src={project.image}
                alt={`${project.title} live application preview`}
                loading="lazy"
              />
            </div>
          </button>
        </DialogTrigger>

        <div className="featured-body">
          <p className="project-category">{project.category}</p>
          <div className="featured-header">
            <h3>{project.title}</h3>
            <div className="card-inline-actions">
              {project.url && (
                <a
                  className="card-link-pill"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe size={13} />
                  Live
                </a>
              )}
              <DialogTrigger asChild>
                <button
                  className="card-details-link"
                  aria-label={`View ${project.title} case study`}
                >
                  Details <ArrowUpRight size={15} />
                </button>
              </DialogTrigger>
            </div>
          </div>
          <p className="project-summary">{project.description}</p>
          <div className="project-tags">
            {stack.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </article>
      <ProjectModal project={project} kind={kind} />
    </Dialog>
  );
}

function CompactProjectCard({
  project,
  number,
}: {
  project: Project;
  number: number;
}) {
  const kind = category(project);
  const stack = project.stack
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const Icon =
    kind === "Backend"
      ? Server
      : project.id === "ecommerce" || project.id === "xprice"
        ? ShoppingBag
        : Code2;

  return (
    <Dialog>
      <article className="compact-card">
        <div className="compact-top">
          <div className="compact-badge">
            <span className="compact-icon">
              <Icon size={15} />
            </span>
            <span className="compact-index">
              {String(number).padStart(2, "0")} · {kind.toUpperCase()}
            </span>
          </div>
          {project.repoUrl ? (
            <a
              className="card-link-pill"
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
          ) : (
            project.status && (
              <span className={`project-status ${statusClass(project.status)}`}>
                {project.status}
              </span>
            )
          )}
        </div>

        <h3>{project.title}</h3>
        <p className="compact-summary">{project.description}</p>

        <div className="compact-footer">
          <div className="project-tags">
            {stack.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <DialogTrigger asChild>
            <button
              className="compact-trigger"
              aria-label={`View ${project.title} details`}
            >
              Overview <ArrowRight size={14} />
            </button>
          </DialogTrigger>
        </div>
      </article>
      <ProjectModal project={project} kind={kind} />
    </Dialog>
  );
}

export function ProjectGallery({
  projects,
}: {
  projects: Project[];
  paused: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("All work");
  const [search, setSearch] = useState("");
  const visible = projects.filter(
    (project) =>
      (filter === "All work" || category(project) === filter) &&
      `${project.title} ${project.stack} ${project.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  const featured = visible.filter((project) => Boolean(project.image));
  const additional = visible.filter((project) => !project.image);

  return (
    <>
      <div className="work-controls">
        <div className="filter-tabs" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item}
              aria-pressed={filter === item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="project-search">
          <Search size={17} />
          <input
            aria-label="Search projects"
            placeholder="Find a project or technology"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      <p className="results-count" role="status">
        {visible.length} project{visible.length === 1 ? "" : "s"} /{" "}
        {filter.toLowerCase()}
      </p>

      {featured.length > 0 && (
        <div className="featured-grid">
          {featured.map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      )}

      {additional.length > 0 && (
        <div className="additional-work">
          <div className="additional-header">
            <p className="eyebrow">
              <span>+</span> APIS &amp; ADDITIONAL ENGINEERING
            </p>
            <span>{additional.length} systems</span>
          </div>
          <div className="compact-grid">
            {additional.map((project, index) => (
              <CompactProjectCard
                key={project.id}
                project={project}
                number={featured.length + index + 1}
              />
            ))}
          </div>
        </div>
      )}

      {!visible.length && (
        <div className="empty-projects">
          <Code2 size={30} />
          <h3>No matching projects.</h3>
          <p>Try another technology or clear the filters.</p>
          <button
            className="button secondary"
            onClick={() => {
              setSearch("");
              setFilter("All work");
            }}
          >
            Show all work
          </button>
        </div>
      )}
    </>
  );
}

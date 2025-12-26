package org.example.workitem.domain.model;

import java.time.Instant;
import java.util.Objects;

public class WorkItem {
  private final WorkItemId id;
  private String title;
  private String description;
  private final Instant createdAt;
  private Instant updatedAt;

  private WorkItem(WorkItemId id, String title, String description, Instant now) {
    this.id = Objects.requireNonNull(id);
    this.title = title;
    this.description = description;
    this.createdAt = Objects.requireNonNull(now);
    this.updatedAt = Objects.requireNonNull(now);
  }

  public static WorkItem createNew(WorkItemId id, String title, String description, Instant now) {
    return new WorkItem(
        WorkItemId.newId(), title, description, now);
  }

  public void update(String title, String description, Instant now) {
    this.title = title;
    this.description = description;
    this.updatedAt = Objects.requireNonNull(now);
  }

  public WorkItemId id() { return id; }
  public String title() { return title; }
  public String description() { return description; }
  public Instant createdAt() { return createdAt; }
  public Instant updatedAt() { return updatedAt; }

}

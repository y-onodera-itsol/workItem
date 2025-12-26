package org.example.workitem.domain.model;

import java.util.Objects;
import java.util.UUID;

public final class WorkItemId {
  private final String value;

  private WorkItemId(String value) {
    this.value = Objects.requireNonNull(value);
  }

  public static WorkItemId newId() {
    return new WorkItemId(UUID.randomUUID().toString());
  }

  public static WorkItemId of(String value) {
    return new WorkItemId(value);
  }

  public String value() {
    return value;
  }
}

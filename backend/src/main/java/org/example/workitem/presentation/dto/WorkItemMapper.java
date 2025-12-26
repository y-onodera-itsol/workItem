package org.example.workitem.presentation.dto;

import org.example.workitem.domain.model.WorkItem;

import java.time.format.DateTimeFormatter;

public final class WorkItemMapper {
  private WorkItemMapper() {}

  public static WorkItemResponse toResponse(WorkItem workItem) {
    return new WorkItemResponse(
        workItem.id().value(),
        workItem.title(),
        workItem.description(),
        DateTimeFormatter.ISO_INSTANT.format(workItem.createdAt()),
        DateTimeFormatter.ISO_INSTANT.format(workItem.updatedAt())
    );
  }
}

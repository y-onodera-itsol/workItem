package org.example.workitem.presentation.dto;

public record WorkItemResponse(
    String id,
    String title,
    String description,
    String createdAt,
    String updatedAt
) {}

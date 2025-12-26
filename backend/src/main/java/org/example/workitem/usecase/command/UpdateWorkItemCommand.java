package org.example.workitem.usecase.command;

public record UpdateWorkItemCommand(String id, String title, String description) {}

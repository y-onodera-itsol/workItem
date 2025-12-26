package org.example.workitem.usecase.service;

import org.example.workitem.domain.model.WorkItem;
import org.example.workitem.domain.model.WorkItemId;
import org.example.workitem.domain.port.Clock;
import org.example.workitem.domain.port.WorkItemRepository;
import org.example.workitem.usecase.command.CreateWorkItemCommand;
import org.example.workitem.usecase.command.UpdateWorkItemCommand;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WorkItemApplicationService {

  private final WorkItemRepository repository;
  private final Clock clock;

  public WorkItemApplicationService(WorkItemRepository repository, Clock clock) {
    this.repository = repository;
    this.clock = clock;
  }

  public List<WorkItem> getAll() {
    return repository.findAll();
  }

  public Optional<WorkItem> getById(String id) {
    return repository.findById(WorkItemId.of(id));
  }

  public WorkItem create(CreateWorkItemCommand cmd) {
    var id = WorkItemId.newId();
    var now = clock.now();
    var workItem = WorkItem.createNew(id, cmd.title(), cmd.description(), now);
    repository.save(workItem);
    return workItem;
  }

  public Optional<WorkItem> update(UpdateWorkItemCommand cmd) {
    var id = WorkItemId.of(cmd.id());
    return repository.findById(id).map(workItem -> {
      workItem.update(cmd.title(), cmd.description(), clock.now());
      repository.save(workItem);
      return workItem;
    });
  }

  public boolean delete(String id) {
    return repository.deleteById(WorkItemId.of(id));
  }
}

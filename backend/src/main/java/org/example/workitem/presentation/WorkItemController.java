package org.example.workitem.presentation;

import org.example.workitem.usecase.command.CreateWorkItemCommand;
import org.example.workitem.usecase.command.UpdateWorkItemCommand;
import org.example.workitem.usecase.service.WorkItemApplicationService;
import org.example.workitem.presentation.dto.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workitems")
@CrossOrigin(origins = "*")
public class WorkItemController {

  private final WorkItemApplicationService app;

  public WorkItemController(WorkItemApplicationService app) {
    this.app = app;
  }

  @GetMapping
  public List<WorkItemResponse> getAll() {
    return app.getAll().stream().map(WorkItemMapper::toResponse).toList();
  }

  @PostMapping
  public WorkItemResponse create(@RequestBody CreateWorkItemRequest req) {
    var workItem = app.create(new CreateWorkItemCommand(req.title(), req.description()));
    return WorkItemMapper.toResponse(workItem);
  }

  @PutMapping("/{id}")
  public ResponseEntity<WorkItemResponse> update(
      @PathVariable("id") String id,
      @RequestBody UpdateWorkItemRequest req
  ) {
    return app.update(new UpdateWorkItemCommand(id, req.title(), req.description()))
        .map(workItem -> ResponseEntity.ok(WorkItemMapper.toResponse(workItem)))
        .orElseGet(() -> ResponseEntity.notFound().build());
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable("id") String id) {
    return app.delete(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
  }
}

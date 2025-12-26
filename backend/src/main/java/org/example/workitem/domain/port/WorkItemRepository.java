package org.example.workitem.domain.port;

import org.example.workitem.domain.model.WorkItem;
import org.example.workitem.domain.model.WorkItemId;

import java.util.List;
import java.util.Optional;

public interface WorkItemRepository {
  List<WorkItem> findAll();
  Optional<WorkItem> findById(WorkItemId id);
  void save(WorkItem workItem);
  boolean deleteById(WorkItemId id);
}

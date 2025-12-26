package org.example.workitem.infrastructure.repository;

import org.example.workitem.domain.model.WorkItem;
import org.example.workitem.domain.model.WorkItemId;
import org.example.workitem.domain.port.WorkItemRepository;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryWorkItemRepository implements WorkItemRepository {

  private final Map<String, WorkItem> store = new ConcurrentHashMap<>();

  @Override
  public List<WorkItem> findAll() {
    return new ArrayList<>(store.values());
  }

  @Override
  public Optional<WorkItem> findById(WorkItemId id) {
    return Optional.ofNullable(store.get(id.value()));
  }

  @Override
  public void save(WorkItem workItem) {
    store.put(workItem.id().value(), workItem);
  }

  @Override
  public boolean deleteById(WorkItemId id) {
    return store.remove(id.value()) != null;
  }
}

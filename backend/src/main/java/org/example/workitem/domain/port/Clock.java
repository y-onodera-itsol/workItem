package org.example.workitem.domain.port;

import java.time.Instant;

public interface Clock {
  Instant now();
}

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class TriageRequest(BaseModel):
    """Inbound alert payload prior to redaction and classification."""

    model_config = ConfigDict(extra="forbid")

    alert_id: str = Field(min_length=1, max_length=128)
    service_name: str = Field(min_length=1, max_length=128)
    environment: Literal["prod", "staging", "dev"]
    raw_message: str = Field(min_length=1, max_length=20000)


class TriageClassification(BaseModel):
    """Strict structured output contract for severity and ownership routing."""

    model_config = ConfigDict(extra="forbid")

    severity: Literal["P1", "P2", "P3", "P4"]
    owning_team: str = Field(min_length=1, max_length=128)
    confidence: float = Field(ge=0.0, le=1.0)
    requires_escalation: bool
    reasoning_summary: str = Field(min_length=1, max_length=1000)

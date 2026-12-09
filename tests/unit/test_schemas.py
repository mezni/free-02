import pytest
from pydantic import ValidationError

from triage_engine.schemas import TriageClassification, TriageRequest


def test_valid_triage_request() -> None:
    req = TriageRequest(
        alert_id="alt-101",
        service_name="billing-api",
        environment="prod",
        raw_message="503 spike on /v1/invoices in us-east-1",
    )
    assert req.environment == "prod"


def test_classification_rejects_out_of_range_confidence() -> None:
    with pytest.raises(ValidationError):
        TriageClassification(
            severity="P1",
            owning_team="payments-core",
            confidence=1.4,
            requires_escalation=True,
            reasoning_summary="Elevated 5xx errors across production pods.",
        )

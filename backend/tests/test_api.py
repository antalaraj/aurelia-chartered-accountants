from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["data"]["storage"] == "json-demo-and-in-memory"


def test_practice_areas_endpoint():
    response = client.get("/api/practice-areas")
    assert response.status_code == 200
    body = response.json()
    assert len(body["data"]) == 4


def test_compliance_filter_and_search():
    response = client.get("/api/compliance", params={"category": "GST", "sort": "asc"})
    assert response.status_code == 200
    items = response.json()["data"]
    assert len(items) >= 2
    assert all(item["category"] == "GST" for item in items)


def test_partners_endpoint():
    response = client.get("/api/partners")
    assert response.status_code == 200
    assert len(response.json()["data"]) == 3


def test_insights_endpoint():
    response = client.get("/api/insights", params={"category": "Taxation"})
    assert response.status_code == 200
    assert len(response.json()["data"]) >= 1


def test_tax_estimate_endpoint():
    response = client.post(
        "/api/tax/estimate",
        json={
            "gross_income": 2_400_000,
            "old_regime_deductions": 250_000,
            "is_salaried": True,
            "residential_status": "resident",
            "age_category": "below_60",
            "other_taxable_adjustments": 0,
        },
    )
    assert response.status_code == 200
    data = response.json()["data"]
    assert data["financial_year"] == "FY 2026–27"
    assert data["new_regime"]["total_annual_tax"] > 0
    assert data["old_regime"]["total_annual_tax"] > 0


def test_workspace_overview_and_patch():
    overview = client.get("/api/workspace/overview")
    assert overview.status_code == 200
    tasks_res = client.get("/api/workspace/tasks")
    assert tasks_res.status_code == 200
    first_task = tasks_res.json()["data"][0]
    toggled = not first_task["completed"]
    patch_res = client.patch(
        f"/api/workspace/tasks/{first_task['id']}",
        json={"completed": toggled},
    )
    assert patch_res.status_code == 200
    assert patch_res.json()["data"]["completed"] == toggled
    # Restore initial state
    client.patch(
        f"/api/workspace/tasks/{first_task['id']}",
        json={"completed": first_task["completed"]},
    )


def test_consultation_validation_and_submission():
    bad = client.post(
        "/api/consultations",
        json={
            "full_name": "A",
            "email": "invalid-email",
            "consultation_type": "Audit & Assurance Briefing",
            "preferred_date": "2026-12-20",
            "preferred_time": "10:30 IST",
        },
    )
    assert bad.status_code == 422

    good = client.post(
        "/api/consultations",
        json={
            "full_name": "Meera Nair",
            "organization": "Demo Ventures Pvt. Ltd.",
            "email": "meera@example.com",
            "consultation_type": "Audit & Assurance Briefing",
            "preferred_date": "2026-12-22",
            "preferred_time": "10:30 IST",
            "office_preference": "Mumbai",
            "notes": "Demo scoping inquiry",
        },
    )
    assert good.status_code == 200
    data = good.json()["data"]
    assert data["demo_mode"] is True
    assert data["reference_id"].startswith("AUR-INQ-")


def test_contact_enquiry_endpoint():
    bad = client.post(
        "/api/contact",
        json={
            "name": "A",
            "email": "invalid",
            "contact_number": "123",
            "service_of_interest": "Audit & Assurance",
            "message": "short",
        },
    )
    assert bad.status_code == 422

    good = client.post(
        "/api/contact",
        json={
            "name": "Priya Menon",
            "organisation": "Meridian Industrial Ltd.",
            "email": "priya@company.in",
            "contact_number": "+91 98200 00000",
            "service_of_interest": "Audit & Assurance",
            "message": "Requesting an initial conversation regarding FY 2026-27 statutory audit scope.",
        },
    )
    assert good.status_code == 200
    data = good.json()["data"]
    assert data["status"] == "accepted"
    assert data["reference_id"].startswith("AUR-CNT-")

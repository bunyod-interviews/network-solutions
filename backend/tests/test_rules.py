def _create(client, title="Fix login bug", priority="high"):
    return client.post(
        "/tickets", json={"title": title, "description": "x", "priority": priority}
    ).json()

def test_done_is_immutable(client):
    t = _create(client)
    client.patch(f"/tickets/{t['id']}/status", json={"status": "done"})
    resp = client.patch(f"/tickets/{t['id']}/status", json={"status": "new"})
    assert resp.status_code == 409
    assert "immutable" in resp.json()["detail"]

def test_done_cannot_be_deleted(client):
    t = _create(client)
    client.patch(f"/tickets/{t['id']}/status", json={"status": "done"})
    resp = client.delete(f"/tickets/{t['id']}", auth=("admin", "admin"))
    assert resp.status_code == 409

def test_unknown_id_404(client):
    assert client.get("/tickets/999").status_code == 404

def test_validation_422(client):
    resp = client.post("/tickets", json={"title": "ab"})
    assert resp.status_code == 422
    resp = client.post("/tickets", json={"title": "Valid title", "description": ""})
    assert resp.status_code == 422

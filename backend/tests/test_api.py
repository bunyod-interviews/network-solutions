def test_create_without_description(client):
    resp = client.post("/tickets", json={"title": "Title only"})
    assert resp.status_code == 201
    assert resp.json()["description"] is None

def test_pagination_shape(client):
    for i in range(3):
        client.post("/tickets", json={"title": f"Ticket {i}", "priority": "low"})
    resp = client.get("/tickets", params={"page": 1, "page_size": 2})
    assert resp.status_code == 200
    body = resp.json()
    assert set(body) == {"items", "total", "page", "page_size"}
    assert body["total"] == 3
    assert body["page_size"] == 2
    assert len(body["items"]) == 2

def test_priority_sort(client):
    client.post("/tickets", json={"title": "Low one", "priority": "low"})
    client.post("/tickets", json={"title": "High one", "priority": "high"})
    items = client.get(
        "/tickets", params={"sort_by": "priority", "order": "desc"}
    ).json()["items"]
    assert items[0]["priority"] == "high"

def test_search_filter(client):
    client.post("/tickets", json={"title": "Database outage"})
    client.post("/tickets", json={"title": "UI tweak"})
    items = client.get("/tickets", params={"q": "database"}).json()["items"]
    assert len(items) == 1
    assert items[0]["title"] == "Database outage"

def test_delete_requires_auth(client):
    t = client.post("/tickets", json={"title": "Deletable item"}).json()
    assert client.delete(f"/tickets/{t['id']}").status_code == 401

def test_delete_forbidden_non_admin(client):
    t = client.post("/tickets", json={"title": "Protected item"}).json()
    resp = client.delete(f"/tickets/{t['id']}", auth=("bob", "wrong"))
    assert resp.status_code == 401

def test_admin_delete(client):
    t = client.post("/tickets", json={"title": "Removable item"}).json()
    resp = client.delete(f"/tickets/{t['id']}", auth=("admin", "admin"))
    assert resp.status_code == 204
    assert client.get(f"/tickets/{t['id']}").status_code == 404

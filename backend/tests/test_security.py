from app.modules.identity.security import hash_password, verify_password, create_access_token, decode_access_token

def test_password_hash_round_trip():
    hashed = hash_password("a-strong-test-password")
    assert hashed != "a-strong-test-password"
    assert verify_password("a-strong-test-password", hashed)
    assert not verify_password("wrong-password", hashed)

def test_access_token_contains_subject():
    token = create_access_token("00000000-0000-0000-0000-000000000001")
    assert decode_access_token(token)["sub"] == "00000000-0000-0000-0000-000000000001"

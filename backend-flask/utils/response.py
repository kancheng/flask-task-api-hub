from flask import jsonify


def ok(data=None, message=None, status_code=200):
    body = {"success": True}
    if message is not None:
        body["message"] = message
    if data is not None:
        body["data"] = data
    return jsonify(body), status_code


def err(message, status_code=400):
    return jsonify({"success": False, "message": message}), status_code

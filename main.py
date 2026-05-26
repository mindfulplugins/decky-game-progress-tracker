import json
import os
from pathlib import Path

DATA_DIR = Path(os.environ.get("DECKY_PLUGIN_SETTINGS_DIR", "/home/deck/.config/decky-game-progress-tracker"))
DATA_FILE = DATA_DIR / "progress.json"


def _load() -> dict:
    if not DATA_FILE.exists():
        return {}
    with open(DATA_FILE, "r") as f:
        return json.load(f)


def _save(data: dict) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)


class Plugin:
    async def get_all_statuses(self) -> dict:
        return {"store": _load()}

    async def get_game_status(self, app_id: int) -> dict | None:
        return _load().get(str(app_id))

    async def set_game_status(self, app_id: int, status: dict) -> bool:
        data = _load()
        data[str(app_id)] = status
        _save(data)
        return True

    async def delete_game_status(self, app_id: int) -> bool:
        data = _load()
        if str(app_id) in data:
            del data[str(app_id)]
            _save(data)
        return True

    async def _main(self):
        pass

    async def _unload(self):
        pass

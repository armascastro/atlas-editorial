import csv
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONTENT_DIR = BASE_DIR / "content"
TARGET_DIRS = [
    CONTENT_DIR / "iniciativas-editoriales",
    CONTENT_DIR / "actores-del-ecosistema",
]
EXPORT_PATH = BASE_DIR / "exports" / "directorio_atlas_editorial.csv"

COLUMNS = [
    "Nombre del proyecto",
    "Rol en el ecosistema",
    "Categoría",
    "Ciudad / Municipio",
    "Departamento / Alcance",
    "Descripción breve",
    "Líneas temáticas",
    "Formatos y materialidad",
    "Puntos de acceso y circulación",
    "Roles adicionales",
    "Sitio web",
    "Instagram",
    "Contacto",
    "Año de inicio",
    "Uso de ISBN",
    "Forma organizativa",
    "Tamaño de catálogo",
    "Ritmo de novedades",
    "Modelo de financiamiento",
    "conn_distribucion",
    "conn_talleres",
    "conn_librerias",
    "conn_ferias",
    "conn_alianzas",
]

YAML_MAP = {
    "title": "Nombre del proyecto",
    "rol_ecosistema": "Rol en el ecosistema",
    "categoria": "Categoría",
    "ciudad": "Ciudad / Municipio",
    "departamento_alcance": "Departamento / Alcance",
    "descripcion_breve": "Descripción breve",
    "lineas_tematicas": "Líneas temáticas",
    "formatos_materialidad": "Formatos y materialidad",
    "puntos_acceso": "Puntos de acceso y circulación",
    "roles_adicionales": "Roles adicionales",
    "sitio_web": "Sitio web",
    "instagram": "Instagram",
    "contacto": "Contacto",
    "anio_inicio": "Año de inicio",
    "uso_isbn": "Uso de ISBN",
    "forma_organizativa": "Forma organizativa",
    "tamano_catalogo": "Tamaño de catálogo",
    "ritmo_novedades": "Ritmo de novedades",
    "modelo_financiamiento": "Modelo de financiamiento",
}

CONN_MAP = {
    "Distribución": "conn_distribucion",
    "Impresión y producción": "conn_talleres",
    "Librerías": "conn_librerias",
    "Ferias en las que participa": "conn_ferias",
    "Alianzas / Coediciones": "conn_alianzas",
}

WIKILINK_RE = re.compile(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]")


def unquote(val: str) -> str:
    val = val.strip()
    if len(val) >= 2 and val[0] == '"' and val[-1] == '"':
        val = val[1:-1]
        val = val.replace('\\"', '"').replace("\\\\", "\\").replace("\\n", "\n")
    elif len(val) >= 2 and val[0] == "'" and val[-1] == "'":
        val = val[1:-1]
    return val.strip()


def parse_frontmatter(fm_text: str) -> dict[str, str | list[str]]:
    data: dict[str, str | list[str]] = {}
    current_key: str | None = None
    for line in fm_text.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        if line.startswith("  - ") and current_key is not None:
            item = unquote(line[4:])
            if isinstance(data.get(current_key), list):
                data[current_key].append(item)  # type: ignore[union-attr]
            else:
                data[current_key] = [item]
            continue
        if ":" in line and not line.startswith(" "):
            key, rest = line.split(":", 1)
            key = key.strip()
            rest = rest.strip()
            current_key = key
            if rest == "[]":
                data[key] = []
            elif rest == "":
                data[key] = ""
            else:
                data[key] = unquote(rest)
    return data


def parse_connections(body: str) -> dict[str, str]:
    conns: dict[str, str] = {col: "" for col in CONN_MAP.values()}
    m = re.search(r"^##\s+Conexiones en el ecosistema\s*$([\s\S]*?)(?:^---|\Z)", body, re.M)
    if not m:
        return conns
    section = m.group(1)
    for line in section.splitlines():
        line = line.strip()
        if not line.startswith("- **"):
            continue
        for label, col in CONN_MAP.items():
            prefix = f"- **{label}:**"
            if line.startswith(prefix):
                rest = line[len(prefix) :].strip()
                links = []
                for wm in WIKILINK_RE.finditer(rest):
                    display = wm.group(2) if wm.group(2) else wm.group(1)
                    links.append(display.strip())
                conns[col] = "; ".join(links)
                break
    return conns


def main() -> None:
    rows: list[dict[str, str]] = []
    for folder in TARGET_DIRS:
        if not folder.exists():
            continue
        for md_path in folder.glob("*.md"):
            if md_path.name.lower() == "index.md":
                continue
            text = md_path.read_text(encoding="utf-8")
            fm_data: dict[str, str | list[str]] = {}
            body = text
            if text.startswith("---\n"):
                end_idx = text.find("\n---\n", 4)
                if end_idx != -1:
                    fm_data = parse_frontmatter(text[4:end_idx])
                    body = text[end_idx + 5 :]

            row: dict[str, str] = {col: "" for col in COLUMNS}
            for yaml_key, csv_col in YAML_MAP.items():
                val = fm_data.get(yaml_key, "")
                if isinstance(val, list):
                    row[csv_col] = "; ".join(val)
                else:
                    row[csv_col] = val

            if not row["Nombre del proyecto"]:
                row["Nombre del proyecto"] = md_path.stem

            conns = parse_connections(body)
            row.update(conns)
            rows.append(row)

    rows.sort(key=lambda r: r["Nombre del proyecto"].casefold())

    EXPORT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with EXPORT_PATH.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=COLUMNS)
        writer.writeheader()
        writer.writerows(rows)

    link_removed_count = sum(
        1 for r in rows if any("[link removed]" in str(v) for v in r.values())
    )
    print(f"Registros exportados: {len(rows)}")
    print(f"Registros con [link removed]: {link_removed_count}")
    print(f"Archivo generado: {EXPORT_PATH}")


if __name__ == "__main__":
    main()

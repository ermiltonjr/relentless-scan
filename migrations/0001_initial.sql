CREATE TABLE mangas (
    id INTEGER PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL
);

CREATE TABLE chapters (
    id INTEGER PRIMARY KEY,
    manga_id INTEGER NOT NULL REFERENCES mangas(id),
    number REAL NOT NULL,
    title TEXT,
    UNIQUE (manga_id, number)
);

CREATE TABLE pages (
    chapter_id INTEGER NOT NULL REFERENCES chapters(id),
    number INTEGER NOT NULL,
    file_key TEXT NOT NULL UNIQUE,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    UNIQUE(chapter_id, number)
);
import { sql } from "./dbsql.js";

sql `
CREATE TABLE videos(
title   TEXT,
description TEXT,
duration  INTEGER
);
`
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export default function setup() {
    const tmp = fileURLToPath(new URL('../../tmp', import.meta.url));
    fs.rmSync(tmp, { recursive: true, force: true });
    fs.mkdirSync(tmp, { recursive: true });
}

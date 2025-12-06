
const { Client } = require('pg');
const dotenv = require('dotenv');

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

async function setup() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
    });

    try {
        await client.connect();
        console.log('Connected to database');

        const createPNodesTable = `
      CREATE TABLE IF NOT EXISTS pnodes (
        id TEXT PRIMARY KEY,
        ip TEXT,
        rpc_url TEXT,
        first_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        meta JSONB
      );
    `;

        const createSnapshotsTable = `
      CREATE TABLE IF NOT EXISTS snapshots (
        id TEXT PRIMARY KEY,
        pnode_id TEXT REFERENCES pnodes(id),
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status TEXT,
        performance_score FLOAT,
        storage_gb FLOAT,
        stake_xand FLOAT,
        raw JSONB
      );
    `;

        console.log('Creating pnodes table...');
        await client.query(createPNodesTable);
        console.log('pnodes table created or already exists');

        console.log('Creating snapshots table...');
        await client.query(createSnapshotsTable);
        console.log('snapshots table created or already exists');

        console.log('Database setup complete');
    } catch (err) {
        console.error('Error setting up database:', err);
    } finally {
        await client.end();
    }
}

setup();

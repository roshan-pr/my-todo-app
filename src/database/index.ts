import { Database } from '@nozbe/watermelondb';
import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';
import Todo from './models/Todo';
import { schema } from './schema';

// Import the LokiJS adapter instead of SQLite for better Expo compatibility
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';

// Create adapter with LokiJS for better Expo compatibility
const adapter = new LokiJSAdapter({
    schema,
    migrations: schemaMigrations({
        migrations: [],
    }),
    useWebWorker: false,
    useIncrementalIndexedDB: true,
    onSetUpError: (error: any) => {
        console.error('Database setup error:', error);
    },
});

export const database = new Database({
    adapter,
    modelClasses: [Todo],
});
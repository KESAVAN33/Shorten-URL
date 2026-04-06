/**
 * fixIndex.js - One-time script to fix the corrupted customAlias index.
 *
 * The E11000 error occurs because the old unique index on customAlias
 * was created WITHOUT sparse:true OR was created before sparse:true was set,
 * so MongoDB stored null values in the index — violating uniqueness when
 * a second URL is created without a customAlias.
 *
 * This script:
 * 1. Connects to MongoDB
 * 2. Drops the existing customAlias_1 index
 * 3. Unsets customAlias from all documents where it is null
 * 4. Recreates the correct sparse unique index
 * 5. Exits
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function fixIndex() {
    try {
        console.log('🔧 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected!');

        const db = mongoose.connection.db;
        const collection = db.collection('urls');

        // Step 1: Drop the bad index (ignore error if it doesn't exist)
        try {
            await collection.dropIndex('customAlias_1');
            console.log('✅ Dropped old customAlias_1 index');
        } catch (e) {
            console.log('ℹ️  Index customAlias_1 not found (already dropped or never existed):', e.message);
        }

        // Step 2: Unset customAlias where it is explicitly null
        const result = await collection.updateMany(
            { customAlias: null },
            { $unset: { customAlias: '' } }
        );
        console.log(`✅ Cleaned ${result.modifiedCount} documents (removed null customAlias field)`);

        // Step 3: Recreate the correct sparse unique index
        await collection.createIndex(
            { customAlias: 1 },
            { unique: true, sparse: true, name: 'customAlias_1' }
        );
        console.log('✅ Created correct sparse unique index on customAlias');

        console.log('\n🎉 MongoDB index fix complete! You can now create URLs without a custom alias.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error fixing index:', error.message);
        process.exit(1);
    }
}

fixIndex();

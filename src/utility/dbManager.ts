import { Pool } from 'pg'

const pool = new Pool({
    host: 'aws-1-ap-south-1.pooler.supabase.com',
    port: 6543,
    user: 'postgres.vrzocmktrgntbuxeqzsv',
    database: 'postgres',
    password: 'V6Sgqr2Yw03dtyen',
    ssl: {
        rejectUnauthorized: false
    }
})

pool.connect()
    .then(() => {
        console.log('Supabase PostgreSQL Connected')
    })
    .catch((err: Error | null) => {
        console.log(err)
    })

export default pool



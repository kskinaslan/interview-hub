export function pgRepository(pool){return {
 async createUser(u){const r=await pool.query('INSERT INTO hub_users(id,username,password_hash) VALUES($1,$2,$3) ON CONFLICT(username) DO NOTHING RETURNING id,username,password_hash AS "passwordHash"',[u.id,u.username,u.passwordHash]);return r.rows[0];},
 async findUser(name){return (await pool.query('SELECT id,username,password_hash AS "passwordHash" FROM hub_users WHERE username=$1',[name])).rows[0];},
 async createSession(hash,id,expires){await pool.query('DELETE FROM hub_sessions WHERE expires_at<=now()');await pool.query('INSERT INTO hub_sessions(token_hash,user_id,expires_at) VALUES($1,$2,$3)',[hash,id,expires]);},
 async sessionUser(hash){return (await pool.query('SELECT u.id,u.username FROM hub_sessions s JOIN hub_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()',[hash])).rows[0];},
 async deleteSession(hash){await pool.query('DELETE FROM hub_sessions WHERE token_hash=$1',[hash]);},
 async getSnapshot(id){const row=(await pool.query('SELECT revision,data AS backup,updated_at AS "updatedAt" FROM hub_snapshots WHERE user_id=$1',[id])).rows[0];return row??{revision:0,backup:null,updatedAt:null};},
 async putSnapshot(id,revision,backup){const c=await pool.connect();try{await c.query('BEGIN');await c.query('INSERT INTO hub_snapshots(user_id) VALUES($1) ON CONFLICT DO NOTHING',[id]);const r=await c.query('UPDATE hub_snapshots SET revision=revision+1,data=$3::jsonb,updated_at=now() WHERE user_id=$1 AND revision=$2 RETURNING revision,updated_at AS "updatedAt"',[id,revision,JSON.stringify(backup)]);await c.query('COMMIT');return r.rows[0];}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
};}

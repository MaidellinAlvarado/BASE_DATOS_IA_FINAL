import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// variables de entorno
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Validar que existan las variables
if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Faltan las variables de entorno" );
}

// Exportar cliente compartido
export const supabaseClient = createClient(supabaseUrl, supabaseServiceKey);
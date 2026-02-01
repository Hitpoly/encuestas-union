import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://graybqbouyysvoqtyyoc.supabase.co'
const supabaseKey = 'sb_publishable_sAQUM7vtL4G_5bimukF9zw_iurw1bBj'

export const supabase = createClient(supabaseUrl, supabaseKey)
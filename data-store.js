/**
 * DataStore - A simple utility to handle application data using Supabase
 * instead of a backend server.
 */
const DataStore = {
    TABLES: {
        MATRIMONY: 'matrimony_profiles',
        CONSULTANCY: 'consultancy_users',
        INTERESTS: 'interests',
        CONFIG: 'app_config',
        QUOTES: 'quotes',
        USERS: 'users'
    },

    /**
     * Internal check for Supabase client
     */
    checkClient() {
        if (!window.supabaseClient) {
            const error = 'Supabase client not initialized. Please check your credentials in supabase-client.js and ensure you are running on a local server.';
            console.error(error);
            alert(error);
            return false;
        }
        return true;
    },

    /**
     * Get all motivation quotes
     */
    async getQuotes() {
        if (!this.checkClient()) return [];
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.QUOTES)
            .select('*')
            .order('id', { ascending: true });
        
        if (error) {
            console.error('Error fetching quotes:', error);
            return [];
        }
        return data;
    },

    /**
     * Save a motivation quote (add or update)
     */
    async saveQuote(quote) {
        let result;
        if (quote.id) {
            result = await window.supabaseClient
                .from(this.TABLES.QUOTES)
                .update({ text: quote.text })
                .eq('id', quote.id);
        } else {
            result = await window.supabaseClient
                .from(this.TABLES.QUOTES)
                .insert([{ text: quote.text }]);
        }

        if (result.error) {
            console.error('Error saving quote:', result.error);
            return null;
        }
        return result.data?.[0];
    },

    /**
     * Delete a motivation quote
     */
    async deleteQuote(id) {
        await window.supabaseClient
            .from(this.TABLES.QUOTES)
            .delete()
            .eq('id', id);
    },

    /**
     * Get all profiles for Matrimony
     */
    async getProfiles() {
        if (!this.checkClient()) return [];
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.MATRIMONY)
            .select('*')
            .order('timestamp', { ascending: false });
        
        if (error) {
            console.error('Error fetching profiles:', error);
            return [];
        }
        return data;
    },

    /**
     * Save a new Matrimony profile
     */
    async saveProfile(profile) {
        if (!this.checkClient()) return { success: false, error: 'Client not initialized' };
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.MATRIMONY)
            .insert([profile])
            .select();
        
        if (error) {
            console.error('Error saving profile:', error);
            return { success: false, error: error.message };
        }
        return { success: true, data: data[0] };
    },

    /**
     * Get all consultancy users
     */
    async getConsultancyUsers() {
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.CONSULTANCY)
            .select('*')
            .order('timestamp', { ascending: false });
        
        if (error) {
            console.error('Error fetching consultancy users:', error);
            return [];
        }
        return data;
    },

    /**
     * Save a new consultancy registration
     */
    async saveConsultancyUser(user) {
        if (!this.checkClient()) return { success: false, error: 'Client not initialized' };
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.CONSULTANCY)
            .insert([user])
            .select();
        
        if (error) {
            console.error('Error saving consultancy user:', error);
            return { success: false, error: error.message };
        }
        return { success: true, data: data[0] };
    },

    /**
     * Get all interests
     */
    async getInterests() {
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.INTERESTS)
            .select('*')
            .order('timestamp', { ascending: false });
        
        if (error) {
            console.error('Error fetching interests:', error);
            return [];
        }
        return data;
    },

    /**
     * Save an interest
     */
    async saveInterest(fromId, toId) {
        // Check if exists
        const { data: existing } = await window.supabaseClient
            .from(this.TABLES.INTERESTS)
            .select('*')
            .eq('from_id', fromId)
            .eq('to_id', toId);

        if (existing && existing.length > 0) {
            return { success: false, message: 'Already shared interest!' };
        }

        const { data, error } = await window.supabaseClient
            .from(this.TABLES.INTERESTS)
            .insert([{ from_id: fromId, to_id: toId }])
            .select();

        if (error) return { success: false, message: error.message };
        return { success: true, interest: data[0] };
    },

    /**
     * Get profile by ID
     */
    async getProfileById(id) {
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.MATRIMONY)
            .select('*')
            .eq('id', id)
            .single();
        
        if (error) return null;
        return data;
    },

    /**
     * Export data to CSV and trigger download
     */
    async exportToCSV(type) {
        let data = [];
        if (type === 'matrimony') data = await this.getProfiles();
        else if (type === 'consultancy') data = await this.getConsultancyUsers();
        else if (type === 'interests') data = await this.getInterests();

        if (data.length === 0) {
            alert('No data available to export.');
            return;
        }

        const headers = Object.keys(data[0]).filter(h => h !== 'photo');
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(h => {
                const val = row[h] || '';
                return `"${String(val).replace(/"/g, '""')}"`;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `${type}_data_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    /**
     * Get application configuration
     */
    async getConfig() {
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.CONFIG)
            .select('value')
            .eq('key', 'contact_info')
            .single();
        
        if (error || !data) {
            return {
                name: 'CZ Admin',
                email: 'info@cz.com',
                phone: '+91 98765 43210',
                whatsapp: '+91 98765 43210'
            };
        }
        return data.value;
    },

    /**
     * Delete a Matrimony profile
     */
    async deleteProfile(id) {
        await window.supabaseClient
            .from(this.TABLES.MATRIMONY)
            .delete()
            .eq('id', id);
    },

    /**
     * Delete a consultancy user
     */
    async deleteConsultancyUser(id) {
        await window.supabaseClient
            .from(this.TABLES.CONSULTANCY)
            .delete()
            .eq('id', id);
    },

    /**
     * Delete an interest
     */
    async deleteInterest(id) {
        await window.supabaseClient
            .from(this.TABLES.INTERESTS)
            .delete()
            .eq('id', id);
    },

    /**
     * Authenticate user or admin
     */
    async login(email, password) {
        if (!this.checkClient()) return { success: false, error: 'Database unavailable' };

        // Admin check
        if (email === 'admin@cz.com' && password === 'CZ_Admin_Master') {
            const adminSession = { email, role: 'admin', timestamp: Date.now() };
            sessionStorage.setItem('cz_session', JSON.stringify(adminSession));
            return { success: true, role: 'admin' };
        }

        // 1. Check General Users Table
        const { data: generalUser } = await window.supabaseClient
            .from(this.TABLES.USERS)
            .select('*')
            .eq('email', email)
            .single();

        if (generalUser && generalUser.password === password) {
            const session = { 
                email: generalUser.email, 
                role: 'user', 
                fullname: generalUser.fullname,
                id: generalUser.id,
                timestamp: Date.now() 
            };
            sessionStorage.setItem('cz_session', JSON.stringify(session));
            return { success: true, role: 'user', data: session };
        }

        // 2. Check Legacy Service Tables (Matrimony/Consultancy)
        const { data: mUser } = await window.supabaseClient.from(this.TABLES.MATRIMONY).select('*').eq('email', email).single();
        const { data: cUser } = await window.supabaseClient.from(this.TABLES.CONSULTANCY).select('*').eq('email', email).single();
        const legacyUser = mUser || cUser;

        if (legacyUser && (legacyUser.password === password || (!legacyUser.password && password === ''))) {
            const session = { 
                email: legacyUser.email, 
                role: 'user', 
                id: legacyUser.id,
                timestamp: Date.now() 
            };
            sessionStorage.setItem('cz_session', JSON.stringify(session));
            return { success: true, role: 'user', data: session };
        }

        return { success: false, error: 'Invalid email or password' };
    },

    /**
     * Create a general user
     */
    async saveUser(user) {
        if (!this.checkClient()) return { success: false };
        const { data, error } = await window.supabaseClient
            .from(this.TABLES.USERS)
            .insert([user])
            .select();
        
        if (error) return { success: false, error: error.message };
        return { success: true, data: data[0] };
    },

    /**
     * Site-wide Auth Guard
     */
    checkAuth() {
        const session = this.getSession();
        const isAuthPage = window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html');
        
        if (!session && !isAuthPage) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    /**
     * Check if a session exists
     */
    getSession() {
        const session = sessionStorage.getItem('cz_session');
        return session ? JSON.parse(session) : null;
    },

    /**
     * Logout
     */
    logout() {
        sessionStorage.removeItem('cz_session');
        window.location.href = 'login.html';
    },

    /**
     * Save application configuration
     */
    async saveConfig(config) {
        if (!this.checkClient()) return;
        await window.supabaseClient
            .from(this.TABLES.CONFIG)
            .upsert({ key: 'contact_info', value: config });
    }
};

// Make it available globally
window.DataStore = DataStore;

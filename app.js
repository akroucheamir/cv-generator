// État initial par défaut du CV
const defaultState = {
    template: 'modern',
    accentColor: '#2563eb',
    personal: {
        firstName: 'Alexandre',
        lastName: 'Martin',
        jobTitle: 'Lead Développeur Full Stack & DevOps',
        email: 'alexandre.martin@contact.io',
        phone: '+33 6 45 78 12 39',
        location: 'Lyon, France',
        website: 'github.com/alexandremartin',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    summary: 'Ingénieur logiciel sénior passionné par la conception d’applications web scalables et performantes. Solide expertise en React, Node.js, et architectures cloud AWS. Meneur d’équipe agile, orienté qualité de code et expérience utilisateur.',
    experiences: [
        {
            id: 1,
            title: 'Lead Développeur Full Stack',
            company: 'TechNova Solutions',
            location: 'Lyon',
            startDate: '2022',
            endDate: 'Présent',
            description: 'Conception et développement d’une plateforme SaaS B2B (React, Node.js, PostgreSQL). Management de 5 développeurs, mise en place des pipelines CI/CD et réduction de 40% du temps de chargement.'
        },
        {
            id: 2,
            title: 'Développeur Frontend Senior',
            company: 'WebCraft Agency',
            location: 'Paris',
            startDate: '2019',
            endDate: '2022',
            description: 'Création d’interfaces web sur-mesure pour des clients grands comptes (E-commerce, Fintech). Optimisation SEO et accessibilité (WCAG).'
        }
    ],
    educations: [
        {
            id: 1,
            degree: 'Master en Informatique & Ingénierie Logicielle',
            school: 'EPITA Paris',
            location: 'Paris',
            startDate: '2016',
            endDate: '2019',
            description: 'Spécialisation Systèmes distribués et Architecture Web.'
        }
    ],
    skills: [
        { id: 1, name: 'JavaScript / TypeScript', level: 'Expert' },
        { id: 2, name: 'React / Next.js', level: 'Avancé' },
        { id: 3, name: 'Node.js / Express', level: 'Avancé' },
        { id: 4, name: 'Docker / AWS / Kubernetes', level: 'Intermédiaire' },
        { id: 5, name: 'Git & CI/CD', level: 'Expert' }
    ],
    languages: [
        { id: 1, name: 'Français', level: 'Langue maternelle' },
        { id: 2, name: 'Anglais', level: 'Bilingue (C1)' },
        { id: 3, name: 'Espagnol', level: 'Intermédiaire (B2)' }
    ],
    accomplishments: [
        {
            id: 1,
            title: 'Plateforme E-Learning SaaS',
            description: 'Conception et architecture d’une solution de formation en ligne pour 50 000+ utilisateurs actifs.'
        },
        {
            id: 2,
            title: 'Contribution Open Source (React Ecosystem)',
            description: 'Auteur de packages npm populaires pour la gestion d’état et l’optimisation des rendus.'
        }
    ]
};

// Charger l'état depuis le localStorage avec gestion d'erreur robuste
let storedState = null;
try {
    storedState = JSON.parse(localStorage.getItem('cvcraft_state'));
} catch (e) {
    storedState = null;
}

// Fusionner avec defaultState en garantissant que toutes les propriétés existent
let state = { ...defaultState, ...(storedState || {}) };

// S'assurer que personal existe et possède toutes ses propriétés
if (!state.personal || typeof state.personal !== 'object') {
    state.personal = { ...defaultState.personal };
} else {
    state.personal = { ...defaultState.personal, ...state.personal };
}

// S'assurer que tous les tableaux existent (compatibilité avec anciens localStorage)
if (!Array.isArray(state.experiences)) state.experiences = [];
if (!Array.isArray(state.educations)) state.educations = [];
if (!Array.isArray(state.skills)) state.skills = [];
if (!Array.isArray(state.languages)) state.languages = [];
if (!Array.isArray(state.accomplishments)) state.accomplishments = [];

document.addEventListener('DOMContentLoaded', () => {
    try {
        initTabs();
        initFormFields();
        renderDynamicLists();
        updatePreview();
        initEventListeners();
    } catch (err) {
        console.error('Erreur lors de l\'initialisation de CVCraft:', err);
        updatePreview();
    }
});

// ==========================================
// NAVIGATION ONGLETS FORMULAIRE
// ==========================================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formTabs = document.querySelectorAll('.form-tab');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-tab');

            // Reset styles onglets
            tabBtns.forEach(b => {
                b.classList.remove('text-blue-600', 'border-blue-600', 'bg-white');
                b.classList.add('text-slate-500', 'border-transparent');
            });
            // Activer l'onglet cliqué
            btn.classList.add('text-blue-600', 'border-blue-600', 'bg-white');
            btn.classList.remove('text-slate-500', 'border-transparent');

            // Afficher le contenu correspondant
            formTabs.forEach(tab => {
                if (tab.id === targetId) {
                    tab.classList.remove('hidden');
                } else {
                    tab.classList.add('hidden');
                }
            });
        });
    });
}

// ==========================================
// INITIALISATION DES CHAMPS DE FORMULAIRE
// ==========================================
function initFormFields() {
    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val || '';
    };

    setVal('firstName', state.personal.firstName);
    setVal('lastName', state.personal.lastName);
    setVal('jobTitle', state.personal.jobTitle);
    setVal('email', state.personal.email);
    setVal('phone', state.personal.phone);
    setVal('location', state.personal.location);
    setVal('website', state.personal.website);
    setVal('photoUrl', state.personal.photoUrl);
    setVal('summaryText', state.summary);
    setVal('templateSelect', state.template || 'modern');
    setVal('mobileTemplateSelect', state.template || 'modern');

    highlightSelectedColor(state.accentColor || '#2563eb');
}

function highlightSelectedColor(color) {
    document.querySelectorAll('#colorPicker button').forEach(btn => {
        if (btn.getAttribute('data-color') === color) {
            btn.classList.add('ring-4', 'scale-110');
        } else {
            btn.classList.remove('ring-4', 'scale-110');
        }
    });
}

// ==========================================
// ÉCOUTEURS D'ÉVÉNEMENTS
// ==========================================
function initEventListeners() {
    // Champs personnels
    const personalFields = ['firstName', 'lastName', 'jobTitle', 'email', 'phone', 'location', 'website', 'photoUrl'];
    personalFields.forEach(fieldId => {
        const el = document.getElementById(fieldId);
        if (el) {
            el.addEventListener('input', (e) => {
                state.personal[fieldId] = e.target.value;
                saveAndRefresh();
            });
        }
    });

    // Upload photo de profil
    const photoFileEl = document.getElementById('photoFile');
    if (photoFileEl) {
        photoFileEl.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(uploadEvent) {
                    state.personal.photoUrl = uploadEvent.target.result;
                    const photoUrlEl = document.getElementById('photoUrl');
                    if (photoUrlEl) photoUrlEl.value = "[Image locale chargée]";
                    saveAndRefresh();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Résumé
    const summaryEl = document.getElementById('summaryText');
    if (summaryEl) {
        summaryEl.addEventListener('input', (e) => {
            state.summary = e.target.value;
            saveAndRefresh();
        });
    }

    // Sélecteur de modèle
    const templateSelectEl = document.getElementById('templateSelect');
    if (templateSelectEl) {
        templateSelectEl.addEventListener('change', (e) => {
            state.template = e.target.value;
            const mobileEl = document.getElementById('mobileTemplateSelect');
            if (mobileEl) mobileEl.value = state.template;
            saveAndRefresh();
        });
    }

    const mobileTemplateSelectEl = document.getElementById('mobileTemplateSelect');
    if (mobileTemplateSelectEl) {
        mobileTemplateSelectEl.addEventListener('change', (e) => {
            state.template = e.target.value;
            const tSelect = document.getElementById('templateSelect');
            if (tSelect) tSelect.value = state.template;
            saveAndRefresh();
        });
    }

    // Sélecteur de couleur
    document.querySelectorAll('#colorPicker button').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.getAttribute('data-color');
            state.accentColor = color;
            highlightSelectedColor(color);
            saveAndRefresh();
        });
    });

    // Boutons d'ajout
    const addExpBtn = document.getElementById('addExperienceBtn');
    if (addExpBtn) {
        addExpBtn.addEventListener('click', () => {
            if (!Array.isArray(state.experiences)) state.experiences = [];
            state.experiences.push({
                id: Date.now(),
                title: 'Nouveau poste',
                company: 'Entreprise',
                location: 'Ville',
                startDate: '2023',
                endDate: 'Présent',
                description: 'Description des missions et réalisations.'
            });
            renderExperiences();
            saveAndRefresh();
        });
    }

    const addEduBtn = document.getElementById('addEducationBtn');
    if (addEduBtn) {
        addEduBtn.addEventListener('click', () => {
            if (!Array.isArray(state.educations)) state.educations = [];
            state.educations.push({
                id: Date.now(),
                degree: 'Diplôme ou Certification',
                school: 'École / Université',
                location: 'Ville',
                startDate: '2020',
                endDate: '2023',
                description: 'Détails du cursus.'
            });
            renderEducations();
            saveAndRefresh();
        });
    }

    const addSkillBtn = document.getElementById('addSkillBtn');
    if (addSkillBtn) {
        addSkillBtn.addEventListener('click', () => {
            if (!Array.isArray(state.skills)) state.skills = [];
            state.skills.push({
                id: Date.now(),
                name: 'Nouvelle compétence',
                level: 'Intermédiaire'
            });
            renderSkills();
            saveAndRefresh();
        });
    }

    const addLangBtn = document.getElementById('addLanguageBtn');
    if (addLangBtn) {
        addLangBtn.addEventListener('click', () => {
            if (!Array.isArray(state.languages)) state.languages = [];
            state.languages.push({
                id: Date.now(),
                name: 'Nouvelle langue',
                level: 'Courant'
            });
            renderLanguages();
            saveAndRefresh();
        });
    }

    const addAccBtn = document.getElementById('addAccomplishmentBtn');
    if (addAccBtn) {
        addAccBtn.addEventListener('click', () => {
            if (!Array.isArray(state.accomplishments)) state.accomplishments = [];
            state.accomplishments.push({
                id: Date.now(),
                title: 'Nouvel accomplissement',
                description: 'Description de la réalisation.'
            });
            renderAccomplishments();
            saveAndRefresh();
        });
    }

    // Boutons Action globale
    const btnDemo = document.getElementById('btnDemo');
    if (btnDemo) {
        btnDemo.addEventListener('click', () => {
            state = JSON.parse(JSON.stringify(defaultState));
            initFormFields();
            renderDynamicLists();
            saveAndRefresh();
            showSaveStatus('Données d\'exemple chargées !');
        });
    }

    const btnReset = document.getElementById('btnReset');
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            if (confirm('Voulez-vous vraiment effacer tout le contenu du CV ?')) {
                state = {
                    template: 'modern',
                    accentColor: '#2563eb',
                    personal: { firstName: '', lastName: '', jobTitle: '', email: '', phone: '', location: '', website: '', photoUrl: '' },
                    summary: '',
                    experiences: [],
                    educations: [],
                    skills: [],
                    languages: [],
                    accomplishments: []
                };
                initFormFields();
                renderDynamicLists();
                saveAndRefresh();
                showSaveStatus('CV réinitialisé.');
            }
        });
    }

    // Bouton Télécharger PDF
    const btnDownload = document.getElementById('btnDownload');
    if (btnDownload) {
        btnDownload.addEventListener('click', downloadPDF);
    }

    // Export / Import JSON
    const btnExport = document.getElementById('btnExport');
    if (btnExport) {
        btnExport.addEventListener('click', exportJSON);
    }

    const btnImport = document.getElementById('btnImport');
    if (btnImport) {
        btnImport.addEventListener('click', () => document.getElementById('importFile').click());
    }

    const importFileEl = document.getElementById('importFile');
    if (importFileEl) {
        importFileEl.addEventListener('change', importJSON);
    }
}

// ==========================================
// EXPORT / IMPORT JSON
// ==========================================
function exportJSON() {
    const dataStr = JSON.stringify({ ...state, version: 1 }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CV_${state.personal.firstName || 'Mon'}_${state.personal.lastName || 'CV'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSaveStatus('CV exporté !');
}

function importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedState = JSON.parse(e.target.result);

            // Validation basique de version et structure
            if (importedState.version !== 1) {
                alert('Version de fichier non supportée.');
                return;
            }

            // Mise à jour de l'état avec fusion sécurisée
            state = { ...defaultState, ...importedState };

            // Re-initialisation du formulaire
            initFormFields();
            renderDynamicLists();
            saveAndRefresh();
            showSaveStatus('CV importé avec succès !');
        } catch (err) {
            console.error('Erreur import JSON:', err);
            alert('Fichier JSON invalide ou corrompu.');
        }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset pour permettre le re-import du même fichier
}

// ==========================================
// GESTION DES LISTES DYNAMIQUES (FORMULAIRE)
// ==========================================
function renderDynamicLists() {
    renderExperiences();
    renderEducations();
    renderSkills();
    renderLanguages();
    renderAccomplishments();
}

function renderExperiences() {
    const container = document.getElementById('experiencesList');
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(state.experiences) || state.experiences.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 italic">Aucune expérience ajoutée.</p>';
        return;
    }

    state.experiences.forEach((exp, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 relative group';
        itemDiv.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-700">Expérience #${index + 1}</span>
                <button onclick="removeExperience(${exp.id})" class="text-slate-400 hover:text-rose-600 transition p-1">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <input type="text" value="${exp.title || ''}" placeholder="Poste" oninput="updateExperience(${exp.id}, 'title', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${exp.company || ''}" placeholder="Entreprise" oninput="updateExperience(${exp.id}, 'company', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
            </div>
            <div class="grid grid-cols-3 gap-3">
                <input type="text" value="${exp.location || ''}" placeholder="Ville" oninput="updateExperience(${exp.id}, 'location', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${exp.startDate || ''}" placeholder="Début" oninput="updateExperience(${exp.id}, 'startDate', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${exp.endDate || ''}" placeholder="Fin" oninput="updateExperience(${exp.id}, 'endDate', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
            </div>
            <textarea placeholder="Missions et réalisations..." rows="2" oninput="updateExperience(${exp.id}, 'description', this.value)" class="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">${exp.description || ''}</textarea>
        `;
        container.appendChild(itemDiv);
    });
}

window.updateExperience = function(id, field, value) {
    if (!Array.isArray(state.experiences)) state.experiences = [];
    const exp = state.experiences.find(e => e.id === id);
    if (exp) {
        exp[field] = value;
        saveAndRefresh();
    }
};

window.removeExperience = function(id) {
    if (!Array.isArray(state.experiences)) state.experiences = [];
    state.experiences = state.experiences.filter(e => e.id !== id);
    renderExperiences();
    saveAndRefresh();
};

function renderEducations() {
    const container = document.getElementById('educationsList');
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(state.educations) || state.educations.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 italic">Aucune formation ajoutée.</p>';
        return;
    }

    state.educations.forEach((edu, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 relative';
        itemDiv.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-700">Formation #${index + 1}</span>
                <button onclick="removeEducation(${edu.id})" class="text-slate-400 hover:text-rose-600 transition p-1">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <input type="text" value="${edu.degree || ''}" placeholder="Diplôme" oninput="updateEducation(${edu.id}, 'degree', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${edu.school || ''}" placeholder="École / Université" oninput="updateEducation(${edu.id}, 'school', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
            </div>
            <div class="grid grid-cols-3 gap-3">
                <input type="text" value="${edu.location || ''}" placeholder="Ville" oninput="updateEducation(${edu.id}, 'location', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${edu.startDate || ''}" placeholder="Début" oninput="updateEducation(${edu.id}, 'startDate', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
                <input type="text" value="${edu.endDate || ''}" placeholder="Fin" oninput="updateEducation(${edu.id}, 'endDate', this.value)" class="px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">
            </div>
            <textarea placeholder="Description..." rows="2" oninput="updateEducation(${edu.id}, 'description', this.value)" class="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none">${edu.description || ''}</textarea>
        `;
        container.appendChild(itemDiv);
    });
}

window.updateEducation = function(id, field, value) {
    if (!Array.isArray(state.educations)) state.educations = [];
    const edu = state.educations.find(e => e.id === id);
    if (edu) {
        edu[field] = value;
        saveAndRefresh();
    }
};

window.removeEducation = function(id) {
    if (!Array.isArray(state.educations)) state.educations = [];
    state.educations = state.educations.filter(e => e.id !== id);
    renderEducations();
    saveAndRefresh();
};

function renderSkills() {
    const container = document.getElementById('skillsList');
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(state.skills) || state.skills.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 italic">Aucune compétence ajoutée.</p>';
        return;
    }

    state.skills.forEach(skill => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200';
        itemDiv.innerHTML = `
            <input type="text" value="${skill.name || ''}" placeholder="Compétence" oninput="updateSkill(${skill.id}, 'name', this.value)" class="flex-1 px-2.5 py-1 border border-slate-300 rounded text-xs outline-none">
            <input type="text" value="${skill.level || ''}" placeholder="Niveau" oninput="updateSkill(${skill.id}, 'level', this.value)" class="w-28 px-2.5 py-1 border border-slate-300 rounded text-xs outline-none">
            <button onclick="removeSkill(${skill.id})" class="text-slate-400 hover:text-rose-600 transition p-1">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;
        container.appendChild(itemDiv);
    });
}

window.updateSkill = function(id, field, value) {
    if (!Array.isArray(state.skills)) state.skills = [];
    const skill = state.skills.find(s => s.id === id);
    if (skill) {
        skill[field] = value;
        saveAndRefresh();
    }
};

window.removeSkill = function(id) {
    if (!Array.isArray(state.skills)) state.skills = [];
    state.skills = state.skills.filter(s => s.id !== id);
    renderSkills();
    saveAndRefresh();
};

function renderLanguages() {
    const container = document.getElementById('languagesList');
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(state.languages) || state.languages.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 italic">Aucune langue ajoutée.</p>';
        return;
    }

    state.languages.forEach(lang => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'flex items-center space-x-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200';
        itemDiv.innerHTML = `
            <input type="text" value="${lang.name || ''}" placeholder="Langue" oninput="updateLanguage(${lang.id}, 'name', this.value)" class="flex-1 px-2.5 py-1 border border-slate-300 rounded text-xs outline-none">
            <input type="text" value="${lang.level || ''}" placeholder="Niveau" oninput="updateLanguage(${lang.id}, 'level', this.value)" class="w-28 px-2.5 py-1 border border-slate-300 rounded text-xs outline-none">
            <button onclick="removeLanguage(${lang.id})" class="text-slate-400 hover:text-rose-600 transition p-1">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;
        container.appendChild(itemDiv);
    });
}

window.updateLanguage = function(id, field, value) {
    if (!Array.isArray(state.languages)) state.languages = [];
    const lang = state.languages.find(l => l.id === id);
    if (lang) {
        lang[field] = value;
        saveAndRefresh();
    }
};

window.removeLanguage = function(id) {
    if (!Array.isArray(state.languages)) state.languages = [];
    state.languages = state.languages.filter(l => l.id !== id);
    renderLanguages();
    saveAndRefresh();
};

function renderAccomplishments() {
    const container = document.getElementById('accomplishmentsList');
    if (!container) return;
    container.innerHTML = '';

    if (!Array.isArray(state.accomplishments) || state.accomplishments.length === 0) {
        container.innerHTML = '<p class="text-xs text-slate-400 italic">Aucun accomplissement ajouté.</p>';
        return;
    }

    state.accomplishments.forEach(accomplishment => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-2 relative group';
        itemDiv.innerHTML = `
            <div class="flex items-center justify-between">
                <input type="text" value="${accomplishment.title || ''}" placeholder="Titre du projet / accomplissement" oninput="updateAccomplishment(${accomplishment.id}, 'title', this.value)" class="w-full font-semibold px-2.5 py-1 border border-slate-300 rounded text-xs outline-none focus:ring-1 focus:ring-blue-500">
                <button onclick="removeAccomplishment(${accomplishment.id})" class="text-slate-400 hover:text-rose-600 transition ml-2 p-1">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
            <textarea placeholder="Description rapide..." oninput="updateAccomplishment(${accomplishment.id}, 'description', this.value)" class="w-full px-2.5 py-1 border border-slate-300 rounded text-xs outline-none focus:ring-1 focus:ring-blue-500 h-14 resize-none">${accomplishment.description || ''}</textarea>
        `;
        container.appendChild(itemDiv);
    });
}

window.updateAccomplishment = function(id, field, value) {
    if (!Array.isArray(state.accomplishments)) state.accomplishments = [];
    const accomplishment = state.accomplishments.find(a => a.id === id);
    if (accomplishment) {
        accomplishment[field] = value;
        saveAndRefresh();
    }
};

window.removeAccomplishment = function(id) {
    if (!Array.isArray(state.accomplishments)) state.accomplishments = [];
    state.accomplishments = state.accomplishments.filter(a => a.id !== id);
    renderAccomplishments();
    saveAndRefresh();
};

// ==========================================
// SAUVEGARDE ET RAFRAÎCHISSEMENT DE L'APERÇU
// ==========================================
function saveAndRefresh() {
    try {
        localStorage.setItem('cvcraft_state', JSON.stringify(state));
    } catch (e) {
        console.warn('Impossible de sauvegarder dans le localStorage:', e);
    }
    showSaveStatus('Modifications sauvegardées');
    updatePreview();
}

function showSaveStatus(text) {
    const statusEl = document.getElementById('saveStatus');
    if (!statusEl) return;
    statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${text}</span>`;
    setTimeout(() => {
        if (statusEl) {
            statusEl.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>Modifications sauvegardées</span>`;
        }
    }, 2000);
}

function updatePreview() {
    const previewWrapper = document.getElementById('cvPreview');
    const loader = document.getElementById('cvPreviewLoader');
    const content = document.getElementById('cvPreviewContent');

    if (!previewWrapper || !content || !loader) return;

    try {
        // Rendu défensif
        const accentColor = state.accentColor || '#2563eb';
        const template = state.template || 'modern';
        previewWrapper.style.setProperty('--accent-color', accentColor);
        previewWrapper.className = `cv-template-${template}`;

        // Cacher le loader, afficher le contenu
        loader.classList.add('hidden');
        content.classList.remove('hidden');

        const personal = state.personal || {};
        const summary = state.summary || '';
        const experiences = Array.isArray(state.experiences) ? state.experiences : [];
        const educations = Array.isArray(state.educations) ? state.educations : [];
        const skills = Array.isArray(state.skills) ? state.skills : [];
        const languages = Array.isArray(state.languages) ? state.languages : [];
        const accomplishments = Array.isArray(state.accomplishments) ? state.accomplishments : [];

        // Détection d'un CV totalement vide (ex: après réinitialisation / Reset)
        const isEmptyCV = !personal.firstName && !personal.lastName && !personal.jobTitle &&
                          !personal.email && !personal.phone && !personal.location &&
                          !personal.website && !personal.photoUrl && !summary &&
                          experiences.length === 0 && educations.length === 0 &&
                          skills.length === 0 && languages.length === 0 && accomplishments.length === 0;

        if (isEmptyCV) {
            content.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8 text-slate-400">
                    <div class="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center text-2xl mb-4 border border-slate-200">
                        <i class="fa-solid fa-file-pen"></i>
                    </div>
                    <h3 class="text-base font-bold text-slate-700 mb-1">Votre CV est vide</h3>
                    <p class="text-xs text-slate-500 max-w-sm mb-4 leading-relaxed">
                        Remplissez les informations dans le formulaire à gauche ou cliquez sur le bouton <strong>"Exemple"</strong> en haut pour charger des données de démonstration.
                    </p>
                </div>
            `;
            return;
        }

        const fullName = `${personal.firstName || ''} ${personal.lastName || ''}`.trim() || 'Votre Nom';

        let html = '';

        /* Modèle : Moderne (2 colonnes) */
        if (template === 'modern') {
            html = `
                <div class="cv-header">
                    ${personal.photoUrl ? `<img src="${personal.photoUrl}" class="cv-avatar" alt="Avatar" onerror="this.style.display='none'">` : ''}
                    <div class="flex-1">
                        <h2 class="cv-title">${fullName}</h2>
                        <div class="cv-subtitle">${personal.jobTitle || 'Intitulé du poste'}</div>
                        <div class="cv-contact-info">
                            ${personal.email ? `<span><i class="fa-solid fa-envelope"></i>${personal.email}</span>` : ''}
                            ${personal.phone ? `<span><i class="fa-solid fa-phone"></i>${personal.phone}</span>` : ''}
                            ${personal.location ? `<span><i class="fa-solid fa-location-dot"></i>${personal.location}</span>` : ''}
                            ${personal.website ? `<span><i class="fa-solid fa-globe"></i>${personal.website}</span>` : ''}
                        </div>
                    </div>
                </div>

                <div class="cv-body">
                    <div>
                        ${summary ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-user"></i>Profil Professionnel</div>
                                <p class="text-xs text-slate-700 leading-relaxed">${summary}</p>
                            </div>
                        ` : ''}

                        ${experiences.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-briefcase"></i>Expériences Professionnelles</div>
                                ${experiences.map(exp => `
                                    <div class="cv-item">
                                        <div class="cv-item-header">
                                            <span class="cv-item-title">${exp.title || ''} - <span class="cv-item-subtitle">${exp.company || ''}</span></span>
                                            <span class="cv-item-date">${exp.startDate || ''} - ${exp.endDate || ''}</span>
                                        </div>
                                        <div class="text-[11.5px] text-slate-500 mb-1">${exp.location || ''}</div>
                                        <p class="cv-item-desc">${exp.description || ''}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${educations.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-graduation-cap"></i>Formations & Diplômes</div>
                                ${educations.map(edu => `
                                    <div class="cv-item">
                                        <div class="cv-item-header">
                                            <span class="cv-item-title">${edu.degree || ''}</span>
                                            <span class="cv-item-date">${edu.startDate || ''} - ${edu.endDate || ''}</span>
                                        </div>
                                        <div class="cv-item-subtitle">${edu.school || ''}, ${edu.location || ''}</div>
                                        <p class="cv-item-desc">${edu.description || ''}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>

                    <div>
                        ${skills.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-cogs"></i>Compétences</div>
                                <div class="space-y-1.5">
                                    ${skills.map(s => `
                                        <div class="flex justify-between text-xs bg-slate-50 px-2.5 py-1 rounded border border-slate-100">
                                            <span class="font-medium text-slate-800">${s.name || ''}</span>
                                            <span class="text-slate-500 text-[11px]">${s.level || ''}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        ${languages.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-globe"></i>Langues</div>
                                <div class="space-y-1.5">
                                    ${languages.map(l => `
                                        <div class="flex justify-between text-xs bg-slate-50 px-2.5 py-1 rounded border border-slate-100">
                                            <span class="font-medium text-slate-800">${l.name || ''}</span>
                                            <span class="text-slate-500 text-[11px]">${l.level || ''}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        ${accomplishments.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title"><i class="fa-solid fa-trophy"></i>Accomplissements</div>
                                <div class="space-y-1.5">
                                    ${accomplishments.map(a => `
                                        <div class="bg-slate-50 px-2.5 py-1 rounded border border-slate-100">
                                            <div class="font-medium text-slate-800 text-xs">${a.title || ''}</div>
                                            <div class="text-slate-500 text-[11px] mt-0.5">${a.description || ''}</div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        /* Modèle : Exécutif (formel, Serif) */
        else if (template === 'executive') {
            html = `
                <div class="cv-header">
                    <h2 class="cv-title">${fullName}</h2>
                    <div class="cv-subtitle">${personal.jobTitle || 'Executive Title'}</div>
                    <div class="cv-contact-info">
                        ${personal.email ? `<span>${personal.email}</span>` : ''}
                        ${personal.phone ? `<span>${personal.phone}</span>` : ''}
                        ${personal.location ? `<span>${personal.location}</span>` : ''}
                        ${personal.website ? `<span>${personal.website}</span>` : ''}
                    </div>
                </div>

                ${summary ? `
                    <div class="mb-5 text-center px-6">
                        <p class="text-xs italic text-slate-700 leading-relaxed">${summary}</p>
                    </div>
                ` : ''}

                ${experiences.length > 0 ? `
                    <div class="mb-5">
                        <div class="cv-section-title">Expérience Professionnelle</div>
                        ${experiences.map(exp => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${exp.title || ''} - ${exp.company || ''}</span>
                                    <span class="cv-item-date">${exp.startDate || ''} - ${exp.endDate || ''}</span>
                                </div>
                                <div class="cv-item-subtitle">${exp.location || ''}</div>
                                <p class="cv-item-desc">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${educations.length > 0 ? `
                    <div class="mb-5">
                        <div class="cv-section-title">Formation Académique</div>
                        ${educations.map(edu => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${edu.degree || ''}</span>
                                    <span class="cv-item-date">${edu.startDate || ''} - ${edu.endDate || ''}</span>
                                </div>
                                <div class="cv-item-subtitle">${edu.school || ''}, ${edu.location || ''}</div>
                                <p class="cv-item-desc">${edu.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <div class="grid grid-cols-2 gap-6 mt-6">
                    ${skills.length > 0 ? `
                        <div>
                            <div class="cv-section-title">Compétences Clés</div>
                            <ul class="list-disc list-inside text-xs text-slate-700 space-y-1">
                                ${skills.map(s => `<li><strong>${s.name || ''}</strong> (${s.level || ''})</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    ${languages.length > 0 ? `
                        <div>
                            <div class="cv-section-title">Langues</div>
                            <ul class="list-disc list-inside text-xs text-slate-700 space-y-1">
                                ${languages.map(l => `<li><strong>${l.name || ''}</strong> - ${l.level || ''}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}

                    ${accomplishments.length > 0 ? `
                        <div class="mb-5">
                            <div class="cv-section-title"><i class="fa-solid fa-trophy"></i>Accomplissements & Projets</div>
                            <div class="space-y-1.5">
                                ${accomplishments.map(a => `
                                    <div class="flex justify-between text-xs bg-slate-50 px-2.5 py-1 rounded border border-slate-100">
                                        <span class="font-medium text-slate-800">${a.title || ''}</span>
                                        <span class="text-slate-500 text-[11px]">${a.description || ''}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        /* Modèle : Minimaliste */
        else if (template === 'minimal') {
            html = `
                <div class="cv-header">
                    <h2 class="cv-title">${fullName}</h2>
                    <div class="cv-subtitle">${personal.jobTitle || ''}</div>
                    <div class="cv-contact-info">
                        ${personal.email ? `<span>${personal.email}</span>` : ''}
                        ${personal.phone ? `<span>${personal.phone}</span>` : ''}
                        ${personal.location ? `<span>${personal.location}</span>` : ''}
                        ${personal.website ? `<span>${personal.website}</span>` : ''}
                    </div>
                </div>

                ${summary ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Profil</div>
                        <p class="text-xs text-slate-700 leading-relaxed">${summary}</p>
                    </div>
                ` : ''}

                ${experiences.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Expérience</div>
                        ${experiences.map(exp => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${exp.title || ''} / ${exp.company || ''}</span>
                                    <span class="cv-item-date">${exp.startDate || ''} — ${exp.endDate || ''}</span>
                                </div>
                                <p class="cv-item-desc mt-1">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${educations.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Formation</div>
                        ${educations.map(edu => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${edu.degree || ''} — ${edu.school || ''}</span>
                                    <span class="cv-item-date">${edu.startDate || ''} — ${edu.endDate || ''}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <div class="grid grid-cols-2 gap-8">
                    ${skills.length > 0 ? `
                        <div>
                            <div class="cv-section-title">Compétences</div>
                            <div class="text-xs text-slate-700 space-y-1">
                                ${skills.map(s => `<div>${s.name || ''} <span class="text-slate-400">(${s.level || ''})</span></div>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                    ${languages.length > 0 ? `
                        <div>
                            <div class="cv-section-title">Langues</div>
                            <div class="text-xs text-slate-700 space-y-1">
                                ${languages.map(l => `<div>${l.name || ''} <span class="text-slate-400">(${l.level || ''})</span></div>`).join('')}
                            </div>
                        </div>
                    ` : ''}

                    ${accomplishments.length > 0 ? `
                        <div class="mb-6">
                            <div class="cv-section-title">Accomplissements & Projets</div>
                            ${accomplishments.map(a => `
                                <div class="cv-item">
                                    <div class="cv-item-header">
                                        <span class="cv-item-title">${a.title || ''}</span>
                                        <span class="cv-item-date"></span>
                                    </div>
                                    <p class="cv-item-desc mt-1">${a.description || ''}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
        }

        /* Modèle : Créatif */
        else if (template === 'creative') {
            html = `
                <div class="creative-top-banner">
                    ${personal.photoUrl ? `<img src="${personal.photoUrl}" class="cv-avatar" alt="Avatar" onerror="this.style.display='none'">` : ''}
                    <div>
                        <h2 class="cv-title">${fullName}</h2>
                        <div class="cv-subtitle">${personal.jobTitle || ''}</div>
                        <div class="flex flex-wrap gap-4 mt-2 text-xs opacity-90">
                            ${personal.email ? `<span><i class="fa-solid fa-envelope"></i> ${personal.email}</span>` : ''}
                            ${personal.phone ? `<span><i class="fa-solid fa-phone"></i> ${personal.phone}</span>` : ''}
                            ${personal.location ? `<span><i class="fa-solid fa-location-dot"></i> ${personal.location}</span>` : ''}
                        </div>
                    </div>
                </div>

                <div class="creative-body">
                    <div>
                        ${summary ? `
                            <div class="mb-5">
                                <div class="cv-section-title">À propos</div>
                                <p class="text-xs text-slate-700 leading-relaxed">${summary}</p>
                            </div>
                        ` : ''}

                        ${experiences.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title">Expériences</div>
                                ${experiences.map(exp => `
                                    <div class="cv-item">
                                        <div class="cv-item-header">
                                            <span class="cv-item-title">${exp.title || ''}</span>
                                            <span class="cv-item-date text-xs text-slate-500">${exp.startDate || ''} - ${exp.endDate || ''}</span>
                                        </div>
                                        <div class="text-xs font-medium text-slate-600 mb-1">${exp.company || ''} (${exp.location || ''})</div>
                                        <p class="cv-item-desc">${exp.description || ''}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${educations.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title">Formations</div>
                                ${educations.map(edu => `
                                    <div class="cv-item">
                                        <div class="cv-item-header">
                                            <span class="cv-item-title">${edu.degree || ''}</span>
                                            <span class="cv-item-date text-xs text-slate-500">${edu.startDate || ''} - ${edu.endDate || ''}</span>
                                        </div>
                                        <div class="text-xs text-slate-600">${edu.school || ''}, ${edu.location || ''}</div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>

                    <div>
                        ${skills.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title">Compétences</div>
                                <div class="flex flex-wrap gap-1.5 mt-2">
                                    ${skills.map(s => `<span class="badge-skill">${s.name || ''}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}

                        ${languages.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title">Langues</div>
                                <div class="space-y-1.5 mt-2">
                                    ${languages.map(l => `
                                        <div class="text-xs flex justify-between bg-slate-50 p-1.5 rounded">
                                            <span class="font-medium">${l.name || ''}</span>
                                            <span class="text-slate-500">${l.level || ''}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        ${accomplishments.length > 0 ? `
                            <div class="mb-5">
                                <div class="cv-section-title">Accomplissements & Projets</div>
                                <div class="flex flex-wrap gap-1.5 mt-2">
                                    ${accomplishments.map(a => `<span class="badge-skill">${a.title || ''}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        /* Modèle : Classique (1 colonne fluide) */
        else if (template === 'classic') {
            html = `
                <div class="cv-header">
                    <h2 class="cv-title">${fullName}</h2>
                    <div class="cv-subtitle">${personal.jobTitle || ''}</div>
                    <div class="cv-contact-info">
                        ${personal.email ? `<span>${personal.email}</span>` : ''}
                        ${personal.phone ? `<span>${personal.phone}</span>` : ''}
                        ${personal.location ? `<span>${personal.location}</span>` : ''}
                        ${personal.website ? `<span>${personal.website}</span>` : ''}
                    </div>
                </div>

                ${summary ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Profil</div>
                        <p class="text-xs text-slate-700 leading-relaxed">${summary}</p>
                    </div>
                ` : ''}

                ${experiences.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Expérience</div>
                        ${experiences.map(exp => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${exp.title || ''} / ${exp.company || ''}</span>
                                    <span class="cv-item-date">${exp.startDate || ''} — ${exp.endDate || ''}</span>
                                </div>
                                <p class="cv-item-desc mt-1">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${educations.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Formation</div>
                        ${educations.map(edu => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${edu.degree || ''} — ${edu.school || ''}</span>
                                    <span class="cv-item-date">${edu.startDate || ''} — ${edu.endDate || ''}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${skills.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Compétences</div>
                        <div class="text-xs text-slate-700 space-y-1">
                            ${skills.map(s => `<div>${s.name || ''} <span class="text-slate-400">(${s.level || ''})</span></div>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${languages.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Langues</div>
                        <div class="text-xs text-slate-700 space-y-1">
                            ${languages.map(l => `<div>${l.name || ''} <span class="text-slate-400">(${l.level || ''})</span></div>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${accomplishments.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Accomplissements & Projets</div>
                        ${accomplishments.map(a => `
                            <div class="cv-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${a.title || ''}</span>
                                </div>
                                <p class="cv-item-desc mt-1">${a.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            `;
        }

        /* Modèle : Timeline (1 colonne avec fil conducteur vertical) */
        else if (template === 'timeline') {
            html = `
                <div class="cv-header">
                    <div class="timeline-container">
                        ${personal.photoUrl ? `<img src="${personal.photoUrl}" class="cv-avatar" alt="Avatar" onerror="this.style.display='none'">` : ''}
                        <div>
                            <h2 class="cv-title">${fullName}</h2>
                            <div class="cv-subtitle">${personal.jobTitle || ''}</div>
                            <div class="cv-contact-info">
                                ${personal.email ? `<span>${personal.email}</span>` : ''}
                                ${personal.phone ? `<span>${personal.phone}</span>` : ''}
                                ${personal.location ? `<span>${personal.location}</span>` : ''}
                                ${personal.website ? `<span>${personal.website}</span>` : ''}
                            </div>
                        </div>
                    </div>
                </div>

                ${summary ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Profil</div>
                        <p class="text-xs text-slate-700 leading-relaxed">${summary}</p>
                    </div>
                ` : ''}

                ${experiences.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Expériences Professionnelles</div>
                        ${experiences.map(exp => `
                            <div class="timeline-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${exp.title || ''}</span>
                                    <span class="cv-item-date">${exp.startDate || ''} - ${exp.endDate || ''}</span>
                                </div>
                                <div class="cv-item-subtitle">${exp.company || ''} (${exp.location || ''})</div>
                                <p class="cv-item-desc">${exp.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${educations.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Formations & Diplômes</div>
                        ${educations.map(edu => `
                            <div class="timeline-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${edu.degree || ''}</span>
                                    <span class="cv-item-date">${edu.startDate || ''} - ${edu.endDate || ''}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                ${skills.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Compétences</div>
                        <div class="text-xs text-slate-700 space-y-1">
                            ${skills.map(s => `<div>${s.name || ''} <span class="text-slate-400">(${s.level || ''})</span></div>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${languages.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Langues</div>
                        <div class="text-xs text-slate-700 space-y-1">
                            ${languages.map(l => `<div>${l.name || ''} <span class="text-slate-400">(${l.level || ''})</span></div>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${accomplishments.length > 0 ? `
                    <div class="mb-6">
                        <div class="cv-section-title">Accomplissements & Projets</div>
                        ${accomplishments.map(a => `
                            <div class="timeline-item">
                                <div class="cv-item-header">
                                    <span class="cv-item-title">${a.title || ''}</span>
                                </div>
                                <p class="cv-item-desc mt-1">${a.description || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            `;
        }

        content.innerHTML = html;
    } catch (err) {
        console.error('Erreur lors du rendu de l\'aperçu CV:', err);
        content.innerHTML = `
            <div class="flex flex-col items-center justify-center p-8 text-center text-rose-600 bg-rose-50 border border-rose-200 rounded-lg m-4">
                <i class="fa-solid fa-triangle-exclamation text-3xl mb-2"></i>
                <h3 class="font-bold text-sm mb-1">Erreur d'affichage de l'aperçu</h3>
                <p class="text-xs text-rose-500 mb-3">Une erreur est survenue lors de la génération du modèle.</p>
                <button onclick="location.reload()" class="px-3 py-1.5 bg-rose-600 text-white rounded text-xs font-medium hover:bg-rose-700 transition">
                    Réactualiser la page
                </button>
            </div>
        `;
    }
}

// ==========================================
// TÉLÉCHARGEMENT PDF PROPRE (html2pdf)
// ==========================================
function downloadPDF() {
    const element = document.getElementById('cvPreview');
    if (!element) return;

    const opt = {
        margin:       0,
        filename:     `CV_${state.personal.firstName || 'Mon'}_${state.personal.lastName || 'CV'}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, logging: false, letterRendering: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Feedback visuel de téléchargement
    const btn = document.getElementById('btnDownload');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i><span>Génération...</span>`;
        btn.disabled = true;
    }

    html2pdf().from(element).set(opt).save().then(() => {
        if (btn) {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }).catch(err => {
        console.error('Erreur PDF:', err);
        if (btn) {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
        alert('Erreur lors de la génération du PDF.');
    });
}

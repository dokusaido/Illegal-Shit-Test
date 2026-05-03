(() => {
    'use strict';

    // --- DATA ---
    const roadmapData = {
        title: "Illegal Progression Roadmap",
        tiers: [
            {
                id: "tier0",
                number: 0,
                title: "Tier 0",
                subtitle: "The Gutter",
                theme: "Petty Scavenging",
                summary: "Mail theft, recycling, and base material gathering.",
                position: { x: 18, y: 94 },
                activities: [
                    "Porch Pirating",
                    "Stealing Mail",
                    "Mining & Recycling Grind"
                ],
                progression_parts: [
                    "lockpick_parts (Mail / Packages)",
                    "frayed_wiring (Recycling)"
                ],
                unlock_recipes: [
                    {
                        output: "lockpick x1",
                        requires: ["lockpick_parts x2", "steel x5", "frayed_wiring x2"],
                        notes: "Basic entry tool. Will break on failure."
                    }
                ],
                requirements: {
                    heat: "None",
                    minPlayers: "Solo",
                    tools: ["None required to start"],
                    cooldowns: ["Easily repeatable."]
                },
                rewards: ["Pocket change", "Junk items", "Base crafting materials"],
                notes: ["Forms the baseline economy. Kingpins will need to pay Tier 0s to grind these base mats for high-tier explosives."]
            },
            {
                id: "tier1",
                number: 1,
                title: "Tier 1",
                subtitle: "Street Hustler",
                theme: "Entry Level",
                summary: "Property crime, chop shops, and the start of the drug trade.",
                position: { x: 82, y: 82 },
                activities: [
                    "Low Houses (sleeping peds, 0 XP)",
                    "D / C-Class Boosting",
                    "Chop Shop (tear-down)",
                    "Weed Farm & Edibles Cooking"
                ],
                progression_parts: [
                    "dead_battery (Houses)",
                    "circuit_board (Chop Swap)"
                ],
                unlock_recipes: [
                    {
                        output: "hack_usb x1",
                        requires: ["circuit_board x1", "dead_battery x2", "frayed_wiring x10", "plastic x5"],
                        notes: "Required for digital locks (Laundromat, ATMs, higher houses)."
                    }
                ],
                requirements: {
                    heat: "Low (0-1 Police)",
                    minPlayers: "Solo friendly",
                    tools: ["Lockpick", "Garden Shears (Drugs)", "Trowel (Drugs)"],
                    cooldowns: [
                        "Lockpicks have a chance to break.",
                        "Don't hit the same neighborhood repeatedly."
                    ]
                },
                rewards: ["Small cash (money)", "Basic firearms (weapon_snspistol)", "ls_auto_parts"],
                notes: [
                    "Crucial step for building tech components.",
                    "Homeowners may have a knife."
                ]
            },
            {
                id: "tier2",
                number: 2,
                title: "Tier 2",
                subtitle: "Neighborhood Prowler",
                theme: "The Tech Step-Up",
                summary: "Medium houses with alarms, ATMs, and laundromat hits.",
                position: { x: 18, y: 69 },
                activities: [
                    "Medium Houses (alarms, bat-wielding peds, 1,000 XP)",
                    "Laundromat",
                    "ATM Robberies",
                    "B-Class Boosting",
                    "Shrooms"
                ],
                progression_parts: ["encrypted_chip (Laundromat / ATMs)"],
                unlock_recipes: [
                    {
                        output: "hack_card x1",
                        requires: ["encrypted_chip x1", "decryption_key x1", "plastic x10"],
                        notes: "Grants access to Cash Exchange and bank-tier hacks."
                    }
                ],
                requirements: {
                    heat: "Medium (2-3 Police)",
                    minPlayers: "2+ Recommended",
                    tools: ["hack_usb", "atm_hack_device", "atm_bomb", "metal_rope"],
                    cooldowns: [
                        "Alarms trigger guaranteed on ATMs and Laundromats.",
                        "Heat rises fast."
                    ]
                },
                rewards: ["Medium cash out", "Raw crypto", "Rare coins", "Early drug precursors"],
                notes: ["The bridge tier where police interaction becomes almost guaranteed."]
            },
            {
                id: "tier3",
                number: 3,
                title: "Tier 3",
                subtitle: "Organised Crime",
                theme: "Alarms & Lasers",
                summary: "High houses with laser grids, cargo heists, and synthetic drug labs.",
                position: { x: 82, y: 56 },
                activities: [
                    "High / High2 Houses (laser grids, 10-12k XP)",
                    "Cash Exchange",
                    "Cargo Heist",
                    "A-Class Boosting",
                    "LSD / Crack Cooking"
                ],
                progression_parts: ["impure_chemicals (Cargo / Drugs)"],
                unlock_recipes: [
                    {
                        output: "angle_grinder x1",
                        requires: ["ls_auto_parts x10", "steel x5", "lithium_battery x1"],
                        notes: "Needed to open cargo containers."
                    },
                    {
                        output: "thermite x1",
                        requires: ["impure_chemicals x2", "aluminum x5", "iron x5"],
                        notes: "Melts heavy door locks (Bobcat / Paleto)."
                    }
                ],
                requirements: {
                    heat: "High (3-4 Police)",
                    minPlayers: "2-3 Recommended",
                    tools: ["hack_card", "angle_grinder"],
                    cooldowns: [
                        "Avoiding laser grids requires coordination.",
                        "Long cooldowns between Cargo runs."
                    ]
                },
                rewards: ["High cash yields", "Tactical weapons (weapon_combatpistol)", "Ammo stockpiles"],
                notes: ["Both crafts gate Tier 4: angle grinder for cargo, thermite for the next tier's heavy doors."]
            },
            {
                id: "tier4",
                number: 4,
                title: "Tier 4",
                subtitle: "The Professional",
                theme: "Armed Resistance",
                summary: "Mafia mansions, Fleeca, and Bobcat Security. Mandatory shootouts.",
                position: { x: 18, y: 44 },
                activities: [
                    "Mafia & Celebrity Mansions (armed guards, keypads, 14-16k XP)",
                    "Fleeca Bank",
                    "Bobcat Security",
                    "Meth / Heroin Processing"
                ],
                progression_parts: [
                    "volatile_compound (Bobcat / Fleeca)",
                    "mould_barrel (Mansions)",
                    "coke_brick / weed_brick (Mansions)"
                ],
                unlock_recipes: [
                    {
                        output: "bomb_c4 x1",
                        requires: ["volatile_compound x1", "frayed_wiring x5", "dead_battery x2", "plastic x5", "explosive_casing x1"],
                        notes: "Blows vaults (Bobcat / Maze Bank)."
                    }
                ],
                requirements: {
                    heat: "Heavy (4+ Police)",
                    minPlayers: "3-4 Crew Required",
                    tools: ["thermite", "plasma_cutter", "Heavy firearms"],
                    cooldowns: [
                        "Mandatory shootouts with armed guards.",
                        "Long cooldowns. Full crews required."
                    ]
                },
                rewards: [
                    "Contraband weapons",
                    "Gold bars",
                    "Drug bricks (coke_brick, weed_brick)",
                    "Weapon casting moulds (mould_receiver, mould_barrel)"
                ],
                notes: [
                    "Bobcat is the defining shootout to secure volatile compounds for C4.",
                    "Mansions gate the weapon-casting moulds."
                ]
            },
            {
                id: "tier5",
                number: 5,
                title: "Tier 5",
                subtitle: "Heavy Hitters",
                theme: "The Bank Busters",
                summary: "Paleto, Maze Bank, and Pacific Standard. Maximum security, maximum payout.",
                position: { x: 82, y: 31 },
                activities: [
                    "Paleto Bank",
                    "Maze Bank",
                    "Pacific Standard",
                    "S / S+ Class Boosting"
                ],
                progression_parts: [
                    "blue_keycard (Vaults)",
                    "purple_keycard (Vaults)"
                ],
                unlock_recipes: [
                    {
                        output: "casino_keycard x1",
                        requires: ["blue_keycard x1", "purple_keycard x1", "encrypted_chip x1", "decryption_key x1"],
                        notes: "The golden ticket to the Casino."
                    },
                    {
                        output: "large_drill x1",
                        requires: ["industrial_gears x5", "weapons_grade_alloy x2", "copper_coil x5", "lithium_battery x1"],
                        notes: "Busts the biggest safety deposit boxes."
                    }
                ],
                requirements: {
                    heat: "Extreme (5+ Police / SWAT)",
                    minPlayers: "4+ Highly Coordinated",
                    tools: ["bomb_c4", "thermite", "hack_card"],
                    cooldowns: [
                        "Global cooldowns apply.",
                        "Massive risk of jail time."
                    ]
                },
                rewards: ["Diamonds (diamonds_box)", "Classified documents", "Massive crypto", "Gold bars"],
                notes: ["Highly coordinated efforts to manage crowds, drill boxes, and hack terminals simultaneously."]
            },
            {
                id: "tier6",
                number: 6,
                title: "Tier 6",
                subtitle: "The Kingpin",
                theme: "The Pinnacle",
                summary: "The Diamond Casino Heist and the Art Asylum. Endgame.",
                position: { x: 50, y: 10 },
                isFinal: true,
                activities: [
                    "The Diamond Casino Heist",
                    "The Art Asylum"
                ],
                progression_parts: ["Server dominance", "Bragging rights"],
                unlock_recipes: [
                    {
                        output: "Retirement",
                        requires: ["Not getting caught"],
                        notes: "You made it."
                    }
                ],
                requirements: {
                    heat: "Maximum (8-10+ Police)",
                    minPlayers: "Full Heist Crew",
                    tools: ["casino_keycard", "large_drill", "bomb_c4", "thermite", "plasma_cutter", "hack_card", "hack_usb"],
                    cooldowns: [
                        "Longest server cooldown.",
                        "Endgame event."
                    ]
                },
                rewards: ["Unfathomable wealth", "pink_diamond", "rare_tequila", "painting"],
                notes: [
                    "A multi-stage, multi-tool raid requiring perfect execution.",
                    "Lasers, multiple hacks, drilling, thermite, and C4 all in one run."
                ]
            }
        ],
        new_items_required: [
            {
                name: "explosive_casing",
                label: "Empty Explosive Casing",
                reason: "A shaped plastic and metal shell designed to hold volatile compounds. Needed as the housing to combine with volatile_compound to logically craft bomb_c4. Prevents players from just taping chemicals together. Recommended to be added to the Chop Shop Swap Shop table."
            }
        ]
    };

    // --- DOM HELPERS ---

    // Fail loudly if a required element is missing
    const $ = (id) => {
        const node = document.getElementById(id);
        if (!node) throw new Error(`Missing required element: #${id}`);
        return node;
    };

    // Create an element with optional className, textContent, attributes and children
    const el = (tag, opts = {}, children = []) => {
        const node = document.createElement(tag);
        if (opts.className) node.className = opts.className;
        if (opts.text != null) node.textContent = opts.text;
        if (opts.attrs) {
            for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
        }
        for (const child of children) {
            if (child) node.appendChild(child);
        }
        return node;
    };

    // Build a <ul> from an array of strings
    const buildList = (items, ulClass) => {
        const ul = el('ul', { className: ulClass });
        for (const item of items) {
            ul.appendChild(el('li', { text: String(item) }));
        }
        return ul;
    };

    // Build <div class="panel-section"><h3>title</h3>{body}</div>
    const buildSection = (title, body) => {
        const section = el('div', { className: 'panel-section' });
        section.appendChild(el('h3', { text: title }));
        if (Array.isArray(body)) {
            for (const node of body) section.appendChild(node);
        } else if (body) {
            section.appendChild(body);
        }
        return section;
    };

    // --- DOM REFERENCES ---
    const roadmap       = $('roadmap');
    const sidePanel     = $('sidePanel');
    const overlay       = $('overlay');
    const closeBtn      = $('closeBtn');
    const panelContent  = $('panelContent');
    const newItemsTable = $('newItemsTable');

    // --- RENDER: ROAD MARKERS ---
    const renderRoadmap = () => {
        const frag = document.createDocumentFragment();
        for (const tier of roadmapData.tiers) {
            const className = tier.isFinal ? 'tier-marker tier-marker--final' : 'tier-marker';
            const marker = el('button', {
                className,
                attrs: {
                    type: 'button',
                    'data-tier-id': tier.id,
                    'aria-label': `${tier.title} – ${tier.subtitle}. ${tier.summary}`
                }
            });
            marker.style.setProperty('--x', `${tier.position.x}%`);
            marker.style.setProperty('--y', `${tier.position.y}%`);

            marker.appendChild(el('span', {
                className: 'marker-pin',
                text: String(tier.number),
                attrs: { 'aria-hidden': 'true' }
            }));

            const label = el('span', {
                className: 'marker-label',
                attrs: { 'aria-hidden': 'true' }
            });
            label.appendChild(el('span', { className: 'marker-title', text: tier.title }));
            label.appendChild(el('span', { className: 'marker-subtitle', text: tier.subtitle }));
            marker.appendChild(label);

            frag.appendChild(marker);
        }
        roadmap.appendChild(frag);
    };

    // --- RENDER: NEW ITEMS TABLE ---
    const renderNewItems = () => {
        const frag = document.createDocumentFragment();
        for (const item of roadmapData.new_items_required) {
            const tr = el('tr');
            tr.appendChild(el('td', { className: 'spawn-name', text: item.name }));
            tr.appendChild(el('td', { className: 'item-label', text: item.label }));
            tr.appendChild(el('td', { text: item.reason }));
            frag.appendChild(tr);
        }
        newItemsTable.appendChild(frag);
    };

    // --- RENDER: SIDE PANEL ---
    const buildRecipeBox = (recipe) => {
        const box = el('div', { className: 'recipe-box' });
        box.appendChild(el('div', { className: 'recipe-output', text: recipe.output }));
        box.appendChild(buildList(recipe.requires, 'tight'));
        box.appendChild(el('span', { className: 'recipe-notes', text: recipe.notes }));
        return box;
    };

    const buildRequirementsGrid = (requirements) => {
        const grid = el('div', { className: 'requirements-grid' });

        const heatItem = el('div', { className: 'req-item' });
        heatItem.appendChild(el('span', { className: 'label', text: 'Heat' }));
        heatItem.appendChild(document.createTextNode(requirements.heat));

        const crewItem = el('div', { className: 'req-item' });
        crewItem.appendChild(el('span', { className: 'label', text: 'Crew Size' }));
        crewItem.appendChild(document.createTextNode(requirements.minPlayers));

        grid.appendChild(heatItem);
        grid.appendChild(crewItem);
        return grid;
    };

    const buildToolsAndCooldownList = (requirements) => {
        const ul = el('ul', { className: 'spaced-top' });

        const toolsLi = el('li');
        toolsLi.appendChild(el('strong', { text: 'Tools Needed: ' }));
        toolsLi.appendChild(document.createTextNode(requirements.tools.join(', ')));

        const cdLi = el('li');
        cdLi.appendChild(el('strong', { text: 'Cooldown / Notes: ' }));
        cdLi.appendChild(document.createTextNode(requirements.cooldowns.join(' ')));

        ul.appendChild(toolsLi);
        ul.appendChild(cdLi);
        return ul;
    };

    const renderPanel = (tier) => {
        panelContent.replaceChildren();

        // Title (referenced by aria-labelledby on the dialog)
        panelContent.appendChild(el('h2', {
            text: `${tier.title} – ${tier.subtitle}`,
            attrs: { id: 'panelTitle' }
        }));

        if (tier.theme) {
            panelContent.appendChild(el('p', { className: 'panel-theme', text: tier.theme }));
        }

        panelContent.appendChild(el('p', { className: 'panel-summary', text: tier.summary }));

        panelContent.appendChild(buildSection('Activities', buildList(tier.activities)));
        panelContent.appendChild(buildSection('Progression Outputs', buildList(tier.progression_parts)));

        const recipeBoxes = tier.unlock_recipes.map(buildRecipeBox);
        panelContent.appendChild(buildSection('Crafting Gates (Unlocks)', recipeBoxes));

        panelContent.appendChild(buildSection('Operational Risk', [
            buildRequirementsGrid(tier.requirements),
            buildToolsAndCooldownList(tier.requirements)
        ]));

        panelContent.appendChild(buildSection('Rewards', buildList(tier.rewards)));

        panelContent.appendChild(buildSection(
            'Designer Notes',
            el('p', { className: 'designer-note', text: tier.notes.join(' ') })
        ));
    };

    // --- PANEL OPEN / CLOSE WITH FOCUS MANAGEMENT ---
    let lastTrigger = null;
    let hideTimeoutId = null;
    // Must match the slide-out duration in styles.css (.side-panel transition: right 0.4s)
    const PANEL_TRANSITION_MS = 400;

    const openPanel = (tier, trigger) => {
        // Cancel any pending hide from a previous close
        if (hideTimeoutId !== null) {
            clearTimeout(hideTimeoutId);
            hideTimeoutId = null;
        }

        lastTrigger = trigger ?? null;
        renderPanel(tier);
        sidePanel.hidden = false;
        overlay.hidden = false;
        // Force a reflow so the slide-in transition runs after [hidden] is removed
        void sidePanel.offsetWidth;
        sidePanel.classList.add('open');
        overlay.classList.add('open');
        closeBtn.focus();
    };

    const closePanel = () => {
        if (sidePanel.hidden) return;

        sidePanel.classList.remove('open');
        overlay.classList.remove('open');

        // Hide after the slide-out transition completes. Cancellable, so a
        // quick reopen doesn't end up hiding the freshly-opened panel.
        if (hideTimeoutId !== null) clearTimeout(hideTimeoutId);
        hideTimeoutId = setTimeout(() => {
            sidePanel.hidden = true;
            overlay.hidden = true;
            hideTimeoutId = null;
        }, PANEL_TRANSITION_MS);

        if (lastTrigger && typeof lastTrigger.focus === 'function') {
            lastTrigger.focus();
        }
        lastTrigger = null;
    };

    // --- EVENT WIRING ---

    // Event delegation on the roadmap container
    roadmap.addEventListener('click', (e) => {
        const marker = e.target.closest('.tier-marker');
        if (!marker) return;
        const tier = roadmapData.tiers.find(t => t.id === marker.dataset.tierId);
        if (tier) openPanel(tier, marker);
    });

    closeBtn.addEventListener('click', closePanel);
    overlay.addEventListener('click', closePanel);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !sidePanel.hidden) {
            closePanel();
        }
    });

    // --- INIT ---
    renderRoadmap();
    renderNewItems();
})();

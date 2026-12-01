/* CustomLobbies.com - Competitive Esports Leagues Engine for WARDOGS, Rob Run & Zealot Hockey */
class LeaguesEngine {
  constructor() {
    this.currentSeason = 'Season 4: Cyberpunk Showdown';
    this.seasonTimeRemaining = '14 Days 08 Hours';
    this.totalPrizePool = '$35,000 USD';

    // Competitive Leagues Database (WARDOGS, Rob Run & Zealot Hockey)
    this.leagues = {
      'WARDOGS': {
        season: 'Season 4: Amber Strike',
        prizePool: '$5,000 USD',
        divisions: [
          {
            id: 'premier',
            name: '🏆 WARDOGS Premier Battalion Division',
            minElo: 2200,
            prize: '$3,000 USD',
            teams: [
              { rank: 1, name: 'Vanguard Command', tag: '[VNG]', wins: 14, losses: 1, points: 42, roundDelta: '+168', winRate: '93.3%', elo: 2680, captain: 'Ghost_Dog_99' },
              { rank: 2, name: 'Apex Raiders', tag: '[APEX]', wins: 12, losses: 3, points: 36, roundDelta: '+120', winRate: '80.0%', elo: 2450, captain: 'Vanguard_Marshal' },
              { rank: 3, name: 'Cyber Spectre Unit', tag: '[SPEC]', wins: 10, losses: 5, points: 30, roundDelta: '+78', winRate: '66.7%', elo: 2320, captain: 'Shadow_K9' }
            ]
          },
          {
            id: 'diamond',
            name: '🥇 Diamond Mercenary Division',
            minElo: 1800,
            prize: '$1,500 USD',
            teams: [
              { rank: 1, name: 'Iron Claw Squad', tag: '[IRON]', wins: 11, losses: 2, points: 33, roundDelta: '+95', winRate: '84.6%', elo: 2110, captain: 'Hammer_6' }
            ]
          },
          {
            id: 'challenger',
            name: '🥉 Challenger Open Division',
            minElo: 0,
            prize: '$500 USD',
            teams: [
              { rank: 1, name: 'Alpha Squad 99', tag: '[A99]', wins: 8, losses: 1, points: 24, roundDelta: '+72', winRate: '88.9%', elo: 1650, captain: 'RookieDog' }
            ]
          }
        ],
        fixtures: [
          { week: 'Week 5 Matchup', teamA: 'Vanguard Command', teamB: 'Apex Raiders', date: 'Tonight 20:00 EST', format: '33v33v33 Tri-Faction War', status: '🔴 LIVE BROADCAST' },
          { week: 'Week 5 Matchup', teamA: 'Cyber Spectre Unit', teamB: 'Iron Claw Squad', date: 'Tomorrow 21:00 EST', format: '33v33v33 Tri-Faction War', status: 'UPCOMING' }
        ]
      },
      'Rob Run': {
        season: 'Season 4: Vault Heist',
        prizePool: '$3,500 USD',
        divisions: [
          {
            id: 'premier',
            name: '🏆 Rob Run Pro Heist Circuit',
            minElo: 2000,
            prize: '$2,500 USD',
            teams: [
              { rank: 1, name: 'Vault Breakers', tag: '[VLT]', wins: 13, losses: 0, points: 39, roundDelta: '+180', winRate: '100%', elo: 2750, captain: 'VaultRunner' },
              { rank: 2, name: 'Neon Sprinters', tag: '[RUN]', wins: 10, losses: 3, points: 30, roundDelta: '+92', winRate: '76.9%', elo: 2420, captain: 'DashKing' }
            ]
          },
          {
            id: 'challenger',
            name: '🥉 Rob Run Open Cup',
            minElo: 0,
            prize: '$1,000 USD',
            teams: [
              { rank: 1, name: 'Subway Crew', tag: '[SUB]', wins: 7, losses: 2, points: 21, roundDelta: '+50', winRate: '77.8%', elo: 1820, captain: 'HeistMaster' }
            ]
          }
        ],
        fixtures: [
          { week: 'Finals Matchup', teamA: 'Vault Breakers', teamB: 'Neon Sprinters', date: 'Sept 19 19:00 EST', format: 'Best of 5 Heist Run', status: 'UPCOMING' }
        ]
      },
      'Zealot Hockey': {
        season: 'Season 4: Frozen Cup',
        prizePool: '$3,000 USD',
        divisions: [
          {
            id: 'premier',
            name: '🏆 Zealot Hockey Premier Rink',
            minElo: 2000,
            prize: '$2,000 USD',
            teams: [
              { rank: 1, name: 'Zealot Ice Kings', tag: '[ZIK]', wins: 12, losses: 2, points: 36, roundDelta: '+135', winRate: '85.7%', elo: 2620, captain: 'PuckZealot' },
              { rank: 2, name: 'Cyber Skaters', tag: '[ICE]', wins: 9, losses: 4, points: 27, roundDelta: '+64', winRate: '69.2%', elo: 2340, captain: 'Glacier99' }
            ]
          }
        ],
        fixtures: [
          { week: 'Week 4 Matchup', teamA: 'Zealot Ice Kings', teamB: 'Cyber Skaters', date: 'Sept 20 20:00 EST', format: 'Best of 3 (3v3 Rink)', status: 'UPCOMING' }
        ]
      }
    };

    // Play Tonight Availability Board
    this.playTonightPosts = [
      { id: 'pt_1', host: 'Ghost_Dog_99', game: 'WARDOGS', timeSlot: 'Tonight 9:00 PM EST', format: '33v33v33 Ranked', spotsFilled: 72, spotsTotal: 99, eloReq: 'Any ELO', joinedPlayers: ['Ghost_Dog_99'] },
      { id: 'pt_2', host: 'VaultRunner', game: 'Rob Run', timeSlot: 'Tonight 8:30 PM EST', format: '5v5 Vault Heist', spotsFilled: 6, spotsTotal: 10, eloReq: '1600+ ELO', joinedPlayers: ['VaultRunner'] },
      { id: 'pt_3', host: 'PuckZealot', game: 'Zealot Hockey', timeSlot: 'Tonight 10:00 PM EST', format: '3v3 Competitive', spotsFilled: 4, spotsTotal: 6, eloReq: '1800+ ELO', joinedPlayers: ['PuckZealot'] }
    ];

    // Lobby Rules Presets
    this.rulesPresets = [
      { id: 'preset_wardogs', name: '🐕 WARDOGS Ranked (99 Players)', description: '33v33v33 Tri-Faction Combined Arms, 128-tick', game: 'WARDOGS', map: 'Sector 4 Outpost', draftType: 'WARDOGS Ranked (33v33v33)', maxSlots: 99 },
      { id: 'preset_robrun', name: '🏃 Rob Run Competitive', description: '5v5 Competitive Heist & Escape, Round Robin / Bracket', game: 'Rob Run', map: 'Downtown Vault', draftType: 'Snake Draft 1-2-2-1', maxSlots: 10 },
      { id: 'preset_zealot', name: '🏒 Zealot Hockey 3v3 Rink', description: '3v3 Fast-Paced Hockey Scrim, 5-Min Periods', game: 'Zealot Hockey', map: 'Zealot Ice Arena', draftType: '3v3 Captain Draft', maxSlots: 6 }
    ];

    // Community Hubs Directory
    this.communityHubs = [
      { id: 'hub_wardogs', name: '🐕 WARDOGS 33v33v33 Battalion Hub', members: 9500, activeLobbies: 5, description: 'Large-scale tactical 99-player tri-faction warfare community.', modCount: 8, banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800' },
      { id: 'hub_robrun', name: '🏃 Rob Run Competitive Hub', members: 7200, activeLobbies: 6, description: 'Official Rob Run custom lobbies, tournaments, and speedrun scrims.', modCount: 6, banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800' },
      { id: 'hub_zealot', name: '🏒 Zealot Hockey Pro League', members: 6800, activeLobbies: 4, description: 'Official Zealot Hockey 3v3 arena community hub.', modCount: 6, banner: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?w=800' }
    ];

    // Reliability & Trust Records
    this.playerReliability = {
      'DEFAULT_USER': { completionRate: '99.2%', completedMatches: 124, noShows: 0, trustBadge: '🛡️ Verified Pristine', honorLevel: 'Level 5 (Legendary)', activeAppeals: 0 }
    };

    // Head-to-Head Squad Rivalries
    this.rivalries = {
      'Valkyrie Esports vs Cyber Titans': { winsA: 4, winsB: 2, total: 6, lastMatch: 'Yesterday (Valkyrie won 16-14)' },
      'Zealot Ice Kings vs Cyber Skaters': { winsA: 5, winsB: 3, total: 8, lastMatch: 'Sept 18 (Overlords won 3-1)' }
    };

    // Match Disputes Records
    this.matchDisputes = [];
  }

  // Play Tonight Board Operations
  createPlayTonightPost(post) {
    const newPost = {
      id: 'post_' + Date.now(),
      host: post.host || 'RadiantReaper',
      avatar: post.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Host',
      game: post.game || 'WARDOGS',
      gameIcon: post.gameIcon || '🎮',
      timeSlot: post.timeSlot || 'Tonight 20:00 EST',
      region: post.region || 'NA-East',
      skillLevel: post.skillLevel || 'Open',
      openSlots: parseInt(post.totalSlots || 5) - 1,
      totalSlots: parseInt(post.totalSlots || 5),
      note: post.note || 'Looking for squad mates tonight!',
      participants: [post.host || 'RadiantReaper'],
      createdAt: 'Just now'
    };
    this.playTonightPosts.unshift(newPost);
    return newPost;
  }

  joinPlayTonightSpot(postId, playerHandle) {
    const post = this.playTonightPosts.find(p => p.id === postId);
    if (!post) return null;

    if (post.openSlots > 0 && !post.participants.includes(playerHandle)) {
      post.participants.push(playerHandle);
      post.openSlots -= 1;
    }
    return post;
  }

  // Preset Management
  saveRulesPreset(preset) {
    const newPreset = {
      id: 'preset_' + Date.now(),
      name: preset.name || 'Custom Presets #1',
      description: preset.description || 'Custom rules setup',
      game: preset.game || 'WARDOGS',
      map: preset.map || 'de_dust2',
      draftType: preset.draftType || 'Competitive 5v5',
      maxSlots: preset.maxSlots || 10
    };
    this.rulesPresets.push(newPreset);
    return newPreset;
  }

  // Player Reliability Lookup
  getReliabilityProfile(userHandle) {
    if (!this.playerReliability[userHandle]) {
      this.playerReliability[userHandle] = {
        completionRate: '100%',
        completedMatches: 0,
        noShows: 0,
        trustBadge: '🛡️ Verified Gamer',
        honorLevel: 'Level 1 (Standard)',
        activeAppeals: 0
      };
    }
    return this.playerReliability[userHandle];
  }

  // Record Match Result & Dispute Handling
  recordMatchResult(lobbyId, captainA, scoreA, captainB, scoreB) {
    if (parseInt(scoreA) === parseInt(scoreB)) {
      // Direct score agreement
      return { status: 'CONFIRMED', winner: captainA, score: `${scoreA}-${scoreB}` };
    } else {
      // Score mismatch -> Open Dispute
      const dispute = {
        id: 'disp_' + Date.now(),
        lobbyId,
        captainA,
        scoreA,
        captainB,
        scoreB,
        status: 'PENDING_EVIDENCE',
        createdAt: new Date().toISOString()
      };
      this.matchDisputes.push(dispute);
      return { status: 'DISPUTED', dispute };
    }
  }

  // Get Rivalry Record
  getRivalryRecord(squadA, squadB) {
    const key1 = `${squadA} vs ${squadB}`;
    const key2 = `${squadB} vs ${squadA}`;
    if (this.rivalries[key1]) return this.rivalries[key1];
    if (this.rivalries[key2]) {
      const r = this.rivalries[key2];
      return { winsA: r.winsB, winsB: r.winsA, total: r.total, lastMatch: r.lastMatch };
    }
    return { winsA: 2, winsB: 1, total: 3, lastMatch: 'Last Week (Close Duel)' };
  }

  // Get League info for specific game
  getLeagueForGame(gameName) {
    if (!gameName) return this.leagues['WARDOGS'];
    return this.leagues[gameName] || this.leagues['WARDOGS'];
  }
}

// Global Export
window.leaguesEngine = new LeaguesEngine();


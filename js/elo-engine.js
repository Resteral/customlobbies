/* CustomLobbies.com - ELO Engine, Play-to-Earn CL-Points Economy, FACEIT Level 1-10 & Guardian AC */

class EloEngine {
  constructor() {
    this.defaultKFactor = 32;

    // FACEIT-Style Level 1 - 10 Rank Tiers + CPL Challenger Tier
    this.rankTiers = [
      { level: 1, name: 'FACEIT Level 1', min: 0, max: 800, badge: '🔴 Level 1', color: '#ff5252' },
      { level: 2, name: 'FACEIT Level 2', min: 801, max: 950, badge: '🟠 Level 2', color: '#ff793f' },
      { level: 3, name: 'FACEIT Level 3', min: 951, max: 1100, badge: '🟡 Level 3', color: '#ffb142' },
      { level: 4, name: 'FACEIT Level 4', min: 1101, max: 1250, badge: '🟢 Level 4', color: '#33d9b2' },
      { level: 5, name: 'FACEIT Level 5', min: 1251, max: 1400, badge: '🟢 Level 5', color: '#2ed573' },
      { level: 6, name: 'FACEIT Level 6', min: 1401, max: 1550, badge: '🔵 Level 6', color: '#70a1ff' },
      { level: 7, name: 'FACEIT Level 7', min: 1551, max: 1700, badge: '🔵 Level 7', color: '#1e90ff' },
      { level: 8, name: 'FACEIT Level 8', min: 1701, max: 1850, badge: '🟣 Level 8', color: '#706fd3' },
      { level: 9, name: 'FACEIT Level 9', min: 1851, max: 2000, badge: '🟣 Level 9', color: '#474787' },
      { level: 10, name: 'FACEIT Level 10 (Master)', min: 2001, max: 2400, badge: '👑 Level 10', color: '#ff5252' },
      { level: 11, name: 'CPL Pro League (FPL Challenger)', min: 2401, max: 9999, badge: '🔥 CPL PRO', color: '#ffd700' }
    ];

    // Max player capacity per game mode
    this.gameCapacities = {
      'WARDOGS': 99,
      'Rob Run': 10,
      'Zealot Hockey': 6
    };

    // Native Rank Systems per Game Title
    this.gameRankSystems = {
      'WARDOGS': [
        { min: 0, max: 500, name: 'Recruit Operative', badge: '⚪ Recruit', color: '#a0a0a0' },
        { min: 501, max: 1100, name: 'Vanguard Trooper', badge: '🩵 Vanguard', color: '#00e5ff' },
        { min: 1101, max: 1700, name: 'Battalion Sergeant', badge: '🟢 Sergeant', color: '#00e676' },
        { min: 1701, max: 2300, name: 'Sector Commander', badge: '💎 Commander', color: '#b388ff' },
        { min: 2301, max: 9999, name: 'WARDOG General', badge: '🐕 WARDOG General', color: '#ffab00' }
      ],
      'Rob Run': [
        { min: 0, max: 400, name: 'Rookie Runner', badge: '⚪ Rookie', color: '#a0a0a0' },
        { min: 401, max: 900, name: 'Street Sprinter', badge: '🩵 Sprinter', color: '#00e5ff' },
        { min: 901, max: 1500, name: 'Vault Raider', badge: '🥇 Vault Raider', color: '#ffd700' },
        { min: 1501, max: 2100, name: 'Master Heister', badge: '💎 Master Heister', color: '#b388ff' },
        { min: 2101, max: 9999, name: 'Rob Run Legend', badge: '🏃 Rob Run Legend', color: '#ff1744' }
      ],
      'Zealot Hockey': [
        { min: 0, max: 800, name: 'Rookie Puck', badge: '🏒 Rookie', color: '#8d6e63' },
        { min: 801, max: 1500, name: 'Amateur Skater', badge: '⛸️ Amateur', color: '#c0c0c0' },
        { min: 1501, max: 2200, name: 'Pro Playmaker', badge: '⚡ Playmaker', color: '#ffd700' },
        { min: 2201, max: 2800, name: 'Master Captain', badge: '👑 Master', color: '#00e5ff' },
        { min: 2801, max: 9999, name: 'Zealot Hockey Legend', badge: '🔥 Zealot Legend', color: '#ff1744' }
      ]
    };

    // Competitive Map Pools
    this.mapPools = {
      'WARDOGS': ['Amber Strike Frontline', 'Sector 4 Outpost', 'Iron Border Citadel', 'Titan Canyon Trench', 'Vanguard Airfield', 'Black Sands Refinery'],
      'Rob Run': ['Downtown Vault', 'Neon Subway', 'Skyline Rooftops', 'Harbor Docks', 'Bank Central'],
      'Zealot Hockey': ['Zealot Ice Arena', 'Frozen Coliseum', 'Neon Rink', 'Metro Ice Center', 'Glacier Stadium']
    };
  }

  // Calculate CL-Points Reward per Match
  calculateMatchPointsRewards(isWin = true, isMVP = false, isTournament = false) {
    let points = 50; // Base participation reward
    if (isWin) points += 100;
    if (isMVP) points += 50;
    if (isTournament) points += 200;

    return {
      pointsEarned: points,
      breakdown: `${isWin ? '+100 Win Bonus' : '+50 Match Played'}${isMVP ? ' | +50 MVP' : ''}${isTournament ? ' | +200 Tourney' : ''}`
    };
  }

  getGameCapacity(gameName) {
    if (!gameName) return 10;
    if (this.gameCapacities[gameName]) return this.gameCapacities[gameName];
    for (const [k, v] of Object.entries(this.gameCapacities)) {
      if (gameName.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(gameName.toLowerCase())) {
        return v;
      }
    }
    return 10;
  }

  getGameMapPool(gameName) {
    if (!gameName) return this.mapPools['WARDOGS'];
    if (this.mapPools[gameName]) return this.mapPools[gameName];
    for (const [k, v] of Object.entries(this.mapPools)) {
      if (gameName.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(gameName.toLowerCase())) {
        return v;
      }
    }
    return this.mapPools['WARDOGS'];
  }

  // Calculate ELO Rating Change
  calculateRatingChange(ratingA, ratingB, outcomeA, kFactor = this.defaultKFactor) {
    const expectedA = 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
    const changeA = Math.round(kFactor * (outcomeA - expectedA));
    return changeA;
  }

  // Get Rank Tier Info (FACEIT Level 1-10)
  getRankTier(mmr) {
    const tier = this.rankTiers.find(t => mmr >= t.min && mmr <= t.max);
    return tier || this.rankTiers[0];
  }

  // Get Native Game Rank Tier per Game Title
  getGameSpecificRank(gameName, mmr) {
    const sys = this.gameRankSystems[gameName];
    if (sys) {
      const match = sys.find(t => mmr >= t.min && mmr <= t.max);
      if (match) return match;
    }
    // Fallback to FACEIT Level 1-10 Engine
    return this.getRankTier(mmr);
  }

  // Player Level & XP System
  calculatePlayerLevel(xp = 3450) {
    const xpPerLevel = 200;
    const level = Math.floor(xp / xpPerLevel) + 1;
    const currentLevelXP = xp % xpPerLevel;
    const pct = Math.round((currentLevelXP / xpPerLevel) * 100);

    let title = 'Level 8 Challenger';
    if (level > 40) title = 'CPL Pro Legend';
    else if (level > 30) title = 'FACEIT Level 10 Master';
    else if (level > 20) title = 'FACEIT Level 8 Veteran';

    return {
      level,
      title,
      xp,
      currentLevelXP,
      xpPerLevel,
      pct
    };
  }

  // Honor & Reputation Level Tiers
  getHonorTier(honorPoints = 0) {
    if (honorPoints >= 300) {
      return { level: 5, name: 'Legend of Honor 👑', badge: '👑 Honor Level 5', color: '#ffd700', icon: '👑' };
    } else if (honorPoints >= 150) {
      return { level: 4, name: 'Exemplary Leader', badge: '🌟 Honor Level 4', color: '#a855f7', icon: '🌟' };
    } else if (honorPoints >= 75) {
      return { level: 3, name: 'Honorable Competitor', badge: '💙 Honor Level 3', color: '#00f2fe', icon: '💙' };
    } else if (honorPoints >= 25) {
      return { level: 2, name: 'Respectable Teammate', badge: '🟢 Honor Level 2', color: '#00e676', icon: '🟢' };
    } else {
      return { level: 1, name: 'Novice Recruit', badge: '⚪ Honor Level 1', color: '#8a99ad', icon: '⚪' };
    }
  }

  // Auto-Balance Team Matchmaker (Highest MMR = Team Captains)
  autoBalanceTeams(playersPool) {
    const sorted = [...playersPool].sort((a, b) => (b.elo || b.mmr || 1800) - (a.elo || a.mmr || 1800));
    
    // Assign 1st highest MMR as Team 1 Captain, 2nd highest MMR as Team 2 Captain
    const cap1 = sorted[0] ? { ...sorted[0], isCaptain: true, captainLabel: '👑 Team 1 Captain (Highest MMR)' } : null;
    const cap2 = sorted[1] ? { ...sorted[1], isCaptain: true, captainLabel: '👑 Team 2 Captain (2nd Highest MMR)' } : null;

    const team1 = cap1 ? [cap1] : [];
    const team2 = cap2 ? [cap2] : [];

    let sum1 = cap1 ? (cap1.elo || 1800) : 0;
    let sum2 = cap2 ? (cap2.elo || 1800) : 0;

    const remaining = sorted.slice(2);
    remaining.forEach((p) => {
      if (sum1 <= sum2) {
        team1.push({ ...p, isCaptain: false });
        sum1 += (p.elo || 1800);
      } else {
        team2.push({ ...p, isCaptain: false });
        sum2 += (p.elo || 1800);
      }
    });

    const avg1 = Math.round(sum1 / (team1.length || 1));
    const avg2 = Math.round(sum2 / (team2.length || 1));
    const mmrDiff = Math.abs(avg1 - avg2);

    return {
      team1,
      team2,
      captain1: cap1,
      captain2: cap2,
      avgMMR1: avg1,
      avgMMR2: avg2,
      mmrDiff
    };
  }

  // Modified Captain Snake Draft (Highest MMRs get Captain, respecting opt-out settings)
  performCustomSnakeDraft(playersPool, passFirstPick = false, selectionMode = 'highest_mmr', explicitCap1 = null, explicitCap2 = null) {
    let sorted = [...playersPool];

    // Sort players by MMR descending
    sorted.sort((a, b) => (Number(b.elo || b.mmr) || 1800) - (Number(a.elo || a.mmr) || 1800));

    // Filter players who allow being captain (not opted out)
    const eligibleCaptains = sorted.filter(p => !p.optOutCaptain && !p.neverCaptain);

    let cap1, cap2, criteriaLabel;

    if (explicitCap1 && explicitCap2) {
      cap1 = sorted.find(p => p.name === explicitCap1) || { name: explicitCap1, elo: 2450, role: 'Team Captain' };
      cap2 = sorted.find(p => p.name === explicitCap2) || { name: explicitCap2, elo: 2450, role: 'Team Captain' };
      criteriaLabel = '👑 Host-Selected Captains';
    } else if (selectionMode === 'random') {
      const candidates = eligibleCaptains.length >= 2 ? eligibleCaptains : sorted;
      const shuffled = [...candidates].sort(() => Math.random() - 0.5);
      cap1 = shuffled[0] || { name: 'Captain Alpha', elo: 2400, role: 'Team Captain' };
      cap2 = shuffled[1] || { name: 'Captain Bravo', elo: 2400, role: 'Team Captain' };
      criteriaLabel = '🎲 Random Selection Captains';
    } else {
      // Identify highest and second highest eligible MMR players
      const highestPlayer = eligibleCaptains[0] || sorted[0] || { name: 'Captain Bravo', elo: 2540, role: 'Team Captain' };
      const secondHighestPlayer = eligibleCaptains.find(p => p.name !== highestPlayer.name) || sorted.find(p => p.name !== highestPlayer.name) || sorted[1] || { name: 'Captain Alpha', elo: 2480, role: 'Team Captain' };
      cap1 = secondHighestPlayer;
      cap2 = highestPlayer;
      const optedOutCount = sorted.filter(p => p.optOutCaptain || p.neverCaptain).length;
      criteriaLabel = optedOutCount > 0 
        ? `Auto-Designated (2nd Highest ELO = 1st Captain • ${optedOutCount} opted out)` 
        : 'Auto-Designated (2nd Highest ELO = 1st Captain)';
    }

    // Remaining unpicked players (includes high MMR players who opted out of captaincy)
    const unpicked = sorted.filter(p => p.name !== cap1.name && p.name !== cap2.name);

    const team1 = [{ ...cap1, isCaptain: true, captainRank: 1, pickNumber: 0, pickLabel: `👑 Captain Alpha (1st Pick • ${criteriaLabel})` }];
    const team2 = [{ ...cap2, isCaptain: true, captainRank: 2, pickNumber: 0, pickLabel: `👑 Captain Bravo (${criteriaLabel})` }];

    let turnOwner = passFirstPick ? 2 : 1; // Default: Captain 1 picks first
    let picksRemainingForTurn = (turnOwner === 1 && !passFirstPick) ? 1 : 2;
    let globalPick = 1;

    while (unpicked.length > 0) {
      const pickedPlayer = unpicked.shift();
      const pWithPick = {
        ...pickedPlayer,
        isCaptain: false,
        pickNumber: globalPick,
        pickLabel: `Pick #${globalPick} (Round ${Math.ceil(globalPick / 2)})`
      };

      if (turnOwner === 1) {
        team1.push(pWithPick);
      } else {
        team2.push(pWithPick);
      }

      globalPick++;
      picksRemainingForTurn--;

      if (picksRemainingForTurn <= 0) {
        turnOwner = turnOwner === 1 ? 2 : 1;
        picksRemainingForTurn = 2;
      }
    }

    const sum1 = team1.reduce((acc, p) => acc + (p.elo || 1800), 0);
    const sum2 = team2.reduce((acc, p) => acc + (p.elo || 1800), 0);

    const optedOutCount = sorted.filter(p => p.optOutCaptain || p.neverCaptain).length;

    return {
      captain1: cap1,
      captain2: cap2,
      team1,
      team2,
      avgMMR1: Math.round(sum1 / (team1.length || 1)),
      avgMMR2: Math.round(sum2 / (team2.length || 1)),
      mmrDelta: Math.abs(Math.round(sum1 / (team1.length || 1)) - Math.round(sum2 / (team2.length || 1))),
      firstPickOwner: passFirstPick ? `Captain #2 (${cap2.name} - Highest ELO • Passed by Cap #1)` : `Captain #1 (${cap1.name} - 2nd Highest ELO)`,
      criteriaLabel: criteriaLabel,
      optedOutCount: optedOutCount
    };
  }

  performSnakeAutoDraft(playersPool) {
    return this.performCustomSnakeDraft(playersPool, false);
  }
}

window.eloEngine = new EloEngine();

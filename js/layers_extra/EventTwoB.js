addLayer("Christmasv2", {
    name: "Christmas",
    symbol: "C26",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#ededed",
    requires: new Decimal(1e3),
    resource: "",
    baseResource: "Pumkins",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        mult = new Decimal(0)
        return mult
    },
    gainExp() {
        return new Decimal(1)
    },
    tooltip() {return "Christmas 2026 v2"},
    row: "ghost",
    layerShown() {return true},
    tabFormat: [
        ["display-text",
        function() { 
            if(player["PTNew"].points.gte(1.79e308) && !player["PTNew"].BrInf) return 'You have <h3>Infinite</h3>* (*More Then 2^1024) Pratice Time'
            if(player["PTNew"].start) return 'You have <h3>' + format(player["PTNew"].points) + '</h3> Pratice Time' 
        },
        { "color": "#ffffff", "font-size": "24px" }],
        ["display-text",
        function() { if(player["PTNew"].start) return '(' + format(getResetGain("PTNew").times(1/100)) + '/sec)' },
        { "color": "#ffffff", "font-size": "16px" }],
        ["tree", {0: {0: "PTNew"}}],
        ["tree", {0: {0: "CD1New"}, 1: {1: "CD2New", 2: "CD3New"}, 2: {1: "CD4New", 2: "CD5New", 3: "CD6New"}, 3: {1: "CD7New", 2: "CD8New", 3: "CD9New", 4: "CD10New"}, 4: {1: "CD11New"}}],
        ["display-text",
        function() { 
            if(player["PTNew"].points.lt(5e3)) return 'Day 1 ENDGAME: 5,000 Pratice Time'
            if(player["PTNew"].points.lt(1e27)) return 'Day 2 ENDGAME: 1e27 Pratice Time'
            if(player["PTNew"].points.lt(1e33)) return 'Day 3 ENDGAME: 1e33 Pratice Time'
            if(player["PTNew"].points.lt(1e75)) return 'Day 4 ENDGAME: 1e75 Pratice Time'
            if(player["PTNew"].points.lt(1e100)) return 'Day 5 ENDGAME: 1e100 Pratice Time'
            if(player["PTNew"].points.lt(1e125)) return 'Day 6 ENDGAME: 1e125 Pratice Time'
            if(player["PTNew"].points.lt(1e185)) return 'Day 7 ENDGAME: 1e185 Pratice Time'
            if(player["PTNew"].points.lt(1e248)) return 'Day 8 ENDGAME: 1e248 Pratice Time'
            if(player["PTNew"].points.lt("e15000")) return 'Day 9 ENDGAME: 1e15,000 Pratice Time (Inflation Time)'
            if(player["PTNew"].points.lt("e43000")) return 'Day 10 ENDGAME: 1e43,000 Pratice Time (Inflation Time PT 2)'
            if(player["PTNew"].points.lt("e21e6")) return 'Day 11 ENDGAME: 1e21,000,000 Pratice Time (Inflation^3 Time)'
            return 'Congratulations! You have reached the end and beaten this Update, ...but for now... For the Last Time.'
        },
        { "color": "#ededed", "font-size": "24px" }],
        "blank",
        "blank",
    ],
    previousTab: "tree-tab",
    leftTab: true,
})

addLayer("PTNew", {
    name: "Pratice Time",
    symbol: "S",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        start: false,
        BrInf: false,
    }},
    color: "#ededed",
    requires: new Decimal(0),
    resource: "Pratice Time",
    baseResource: "Skill",
    baseAmount() {return player.points},
    type: "normal",
    exponent: 0,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(0)
        if(player[this.layer].start) base = base.add(1)

        // Mult
        let mult = new Decimal(1)

        if(hasUpgrade("CD1New", 11)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 21)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 22)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 31)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 32)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 33)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 51)) mult = mult.times(upgradeEffect('CD1New', 51))
            
        if(hasUpgrade("CD1New", 1011)) mult = mult.times(2.22)
        if(hasUpgrade("CD1New", 1021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 1022)) mult = mult.times(3)
        if(hasUpgrade("CD1New", 1031)) mult = mult.times(upgradeEffect('CD1New', 1031))
        if(hasUpgrade("CD1New", 1033)) mult = mult.times(upgradeEffect('CD1New', 1033))
        if(hasUpgrade("CD1New", 1051)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1053)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1054)) mult = mult.times(7.89)
        if(hasUpgrade("CD1New", 1055)) mult = mult.times(9.99)
        if(hasUpgrade("CD1New", 1061)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 1062)) mult = mult.times(1.33)
        if(hasUpgrade("CD1New", 1063)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 1064)) mult = mult.times(1.99)
        if(hasUpgrade("CD1New", 1065)) mult = mult.times(2.001)
        if(hasUpgrade("CD1New", 1066)) mult = mult.times(2.209)
        if(hasUpgrade("CD1New", 1081)) mult = mult.times(11)
        if(hasUpgrade("CD1New", 1082)) mult = mult.times(11)
            
        if(hasUpgrade("CD1New", 2011)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 2021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 2022)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 2031)) mult = mult.times(upgradeEffect("CD1New", 2031))
        if(hasUpgrade("CD1New", 2033)) mult = mult.times(upgradeEffect("CD1New", 2033))
        if(hasUpgrade("CD1New", 2041)) mult = mult.times(10)
            
        if(hasUpgrade("CD1New", 3011)) mult = mult.times(1.25)
        if(hasUpgrade("CD1New", 3021)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 3022)) mult = mult.times(1.75)
        if(hasUpgrade("CD1New", 3031)) mult = mult.times(2)

        if(hasUpgrade("CD1New", 4011)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4022)) mult = mult.times(1.5)
            
        if(hasUpgrade("CD1New", 5011)) mult = mult.times(upgradeEffect('CD1New', 5011))
            
        if(hasUpgrade("CD1New", 6011)) mult = mult.times(7.77)
        if(hasUpgrade("CD1New", 6041)) mult = mult.times(7.77)

        if(hasUpgrade("CD1New", 10022)) mult = mult.times(upgradeEffect('CD1New', 10022))
            
        if(hasMilestone("CD2New", 0)) mult = mult.times(5)
        if(hasMilestone("CD2New", 1)) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 2)) mult = mult.times(2)
        if(hasMilestone("CD2New", 4)) mult = mult.times(2)
        if(hasMilestone("CD2New", 8)) mult = mult.times(3)
        if(hasMilestone("CD2New", 18)) mult = mult.times(42)
        if(hasMilestone("CD2New", 23)) mult = mult.times("e500e3")
        if(hasMilestone("CD2New", 24)) mult = mult.times("e690e3")

        if(hasChallenge("CD3New", 21)) mult = mult.times(1e3)
            
        if(hasChallenge("CD3New", 33)) mult = mult.times(1e3)

        if(getBuyableAmount("CD4New", 11).gte(1)) mult = mult.times(buyableEffect("CD4New", 11))
            
        if(hasChallenge("CD6New", 41)) mult = mult.times(1e3)

        if(hasUpgrade("CD7New", 11)) mult = mult.times(10)
        if(hasUpgrade("CD7New", 21)) mult = mult.times(4)
        if(hasUpgrade("CD7New", 22)) mult = mult.times(1.33)

        if(hasUpgrade("CD7New", 1041)) mult = mult.times(1e3)
            
        if(hasMilestone("CD8New", 0)) mult = mult.times(4)
        if(hasMilestone("CD8New", 4)) mult = mult.times(1e3)

        if(getBuyableAmount("CD9New", 11).gte(1)) mult = mult.times(buyableEffect("CD9New", 11))
        
        if(hasChallenge("CD10New", 44)) mult = mult.times("e5e3")
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(100)
        if(hasUpgrade("CD11New", 21)) mult = mult.times(20)
        if(hasUpgrade("CD11New", 22)) mult = mult.times(5)

        // Exp
        let Exp = new Decimal(1.5)

        if(hasUpgrade("CD1New", 10031)) Exp = Exp.times(1.1)

        if(hasChallenge("CD3New", 33)) Exp = Exp.times(1.05)

        if(hasMilestone("CD5New", 10)) Exp = Exp.times(1.5)

        if(hasUpgrade("CD7New", 1033)) Exp = Exp.times(1.05)
        
        if(hasChallenge("CD10New", 43)) Exp = Exp.times(1.05)

        if(hasUpgrade("CD11New", 61)) Exp = Exp.times(2)

        if(inChallenge("CD3New", 11) || inChallenge("CD3New", 22) || inChallenge("CD6New", 11) || inChallenge("CD6New", 21) || inChallenge("CD6New", 22) || inChallenge("CD6New", 31) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD3New", 42) || inChallenge("CD3New", 51)) Exp = Exp.times(0.1)

        if(inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 32) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33) || inChallenge("CD6New", 51)) Exp = Exp.times(0.125)
        if(inChallenge("CD6New", 51)) Exp = Exp.times(0.125)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)
        
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return new Decimal(0)

        return gain.times(100)
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return !player[this.layer].start},
    branches: ["CD1New"],
    passiveGeneration() {
        let Gen = new Decimal(0.01)

        return Gen
    },
    tabFormat: [
        ["display-text",
        function() { return 'You have ' + format(player[this.layer].points) + ' Pratice Time' },
        { "color": "#ffffff", "font-size": "24px" }],
        "blank",
        ["display-text",
        function() { return '+' + format(getResetGain(this.layer).times(0.01)) + ' Pratice Time/s' },
        { "color": "#ffffff", "font-size": "16px" }],
        "blank",
        "blank",
        "clickables",
    ],
    clickables: {
        11: {
            title() {return "Start Christmas Event"},
            display() {return "start Gaining Pratice Time and Unlock the First layer"},
            canClick() {return true},
            onClick() {
                player[this.layer].start = !player[this.layer].start
            },
            unlocked() {return !player[this.layer].start},
        },
    },
    automate() {
        if(player[this.layer].points.gt(1.79e308) && !player[this.layer].BrInf) player[this.layer].points = new Decimal(1.79e308)
    }
})

addLayer("CD1New", {
    name: "Partridges in a pear tree",
    symbol: "CD1",
    position: 1,
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        BrInf: false,
    }},
    color: "#e5ff00",
    requires: new Decimal(10),
    resource: "Partridges in a pear tree",
    baseResource: "Pratice Time",
    baseAmount() {return player['PTNew'].points},
    tooltip() {
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* ' + layers[this.layer].resource 
        return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource
    },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
        
        if(hasUpgrade("CD1New", 41)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 42)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 43)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 44)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 61)) mult = mult.times(upgradeEffect('CD1New', 61))
            
        if(hasUpgrade("CD1New", 1021)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 1022)) mult = mult.times(3)
        if(hasUpgrade("CD1New", 1032)) mult = mult.times(upgradeEffect('CD1New', 1032))
        if(hasUpgrade("CD1New", 1033)) mult = mult.times(upgradeEffect('CD1New', 1033))
        if(hasUpgrade("CD1New", 1052)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1053)) mult = mult.times(11.1)
        if(hasUpgrade("CD1New", 1054)) mult = mult.times(7.89)
        if(hasUpgrade("CD1New", 1055)) mult = mult.times(10)
        if(hasUpgrade("CD1New", 1061)) mult = mult.times(1.1)
        if(hasUpgrade("CD1New", 1062)) mult = mult.times(1.33)
        if(hasUpgrade("CD1New", 1063)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 1064)) mult = mult.times(1.99)
        if(hasUpgrade("CD1New", 1065)) mult = mult.times(2.001)
        if(hasUpgrade("CD1New", 1066)) mult = mult.times(2.209)
        if(hasUpgrade("CD1New", 1081)) mult = mult.times(11)
        if(hasUpgrade("CD1New", 1082)) mult = mult.times(11)
            
        if(hasUpgrade("CD1New", 2032)) mult = mult.times(upgradeEffect("CD1New", 2032))
        if(hasUpgrade("CD1New", 2033)) mult = mult.times(upgradeEffect("CD1New", 2033))
        if(hasUpgrade("CD1New", 2041)) mult = mult.times(10)
            
        if(hasUpgrade("CD1New", 3011)) mult = mult.times(1.25)
        if(hasUpgrade("CD1New", 3021)) mult = mult.times(1.5)
        if(hasUpgrade("CD1New", 3022)) mult = mult.times(1.75)
        if(hasUpgrade("CD1New", 3031)) mult = mult.times(2)
            
        if(hasUpgrade("CD1New", 5031)) mult = mult.times(upgradeEffect('CD1New', 5031))
            
        if(hasUpgrade("CD1New", 6021)) mult = mult.times(7.77)
        if(hasUpgrade("CD1New", 6041)) mult = mult.times(7.77)
            
        if(hasUpgrade("CD1New", 7011)) mult = mult.times(upgradeEffect('CD1New', 7011))

        if(hasUpgrade("CD1New", 8011)) mult = mult.times(upgradeEffect('CD1New', 8011))
        if(hasUpgrade("CD1New", 8032)) mult = mult.times("e1e3")

        if(hasUpgrade("CD1New", 10011)) mult = mult.times(upgradeEffect('CD1New', 10011))
            
        if(hasMilestone("CD2New", 1)) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 2)) mult = mult.times(1.5)
        if(hasMilestone("CD2New", 4)) mult = mult.times(4)
        if(hasMilestone("CD2New", 6)) mult = mult.times(1.1)
        if(hasMilestone("CD2New", 8)) mult = mult.times(3)
        if(hasMilestone("CD2New", 10)) mult = mult.times(5)
        if(hasMilestone("CD2New", 14)) mult = mult.times(3)
        if(hasMilestone("CD2New", 16)) mult = mult.times(2.1)
        if(hasMilestone("CD2New", 17)) mult = mult.times(42)
        if(hasMilestone("CD2New", 22)) mult = mult.times("e500e3")
        if(hasMilestone("CD2New", 24)) mult = mult.times("e690e3")

        if(hasChallenge("CD3New", 21)) mult = mult.times(1e3)
            
        if(hasChallenge("CD3New", 33)) mult = mult.times(1e3)

        if(getBuyableAmount("CD4New", 22).gte(1)) mult = mult.times(buyableEffect("CD4New", 22))

        if(hasMilestone("CD5New", 4)) mult = mult.times(10)

        if(hasChallenge("CD6New", 11)) mult = mult.times(1e3)
        if(hasChallenge("CD6New", 41)) mult = mult.times(1e3)

        if(hasUpgrade("CD7New", 11)) mult = mult.times(10)
        if(hasUpgrade("CD7New", 21)) mult = mult.times(4)
            
        if(hasUpgrade("CD7New", 1021)) mult = mult.times(100)
        if(hasUpgrade("CD7New", 1031)) mult = mult.times(2)
        if(hasUpgrade("CD7New", 1032)) mult = mult.times(10)
            
        if(hasMilestone("CD8New", 0)) mult = mult.times(4)
        if(hasMilestone("CD8New", 4)) mult = mult.times(1e3)
        if(hasMilestone("CD8New", 19)) mult = mult.times(10e9)

        if(getBuyableAmount("CD9New", 22).gte(1)) mult = mult.times(buyableEffect("CD9New", 22))
            
        if(hasChallenge("CD10New", 11)) mult = mult.times("e500")
        if(hasChallenge("CD10New", 22)) mult = mult.times("e1e3")
        if(hasChallenge("CD10New", 33)) mult = mult.times("e5e3")
        if(hasChallenge("CD10New", 44)) mult = mult.times("e5e3")
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(100)
        if(hasUpgrade("CD11New", 21)) mult = mult.times(20)

        // Exp
        let Exp = new Decimal(1)

        if(hasUpgrade("CD1New", 10032)) Exp = Exp.times(1.1)

        if(hasUpgrade("CD7New", 2011)) Exp = Exp.times(1.5)
        
        if(hasChallenge("CD10New", 42)) Exp = Exp.times(1.05)

        if(inChallenge("CD3New", 11) || inChallenge("CD3New", 22) || inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD3New", 31) || inChallenge("CD3New", 32)) Exp = Exp.times(0.25)
        if(inChallenge("CD3New", 33) || inChallenge("CD3New", 42) || inChallenge("CD3New", 51)) Exp = Exp.times(0.1)
        if(inChallenge("CD3New", 41)) Exp = Exp.times(0.33)
            
        if(inChallenge("CD6New", 22) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 42)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 33) || inChallenge("CD6New", 51)) Exp = Exp.times(0.5)
        if(inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) Exp = Exp.times(0.75)
        if(inChallenge("CD6New", 51)) Exp = Exp.times(0.125)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return new Decimal(0)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].start},
    deactivated() {return inChallenge("CD10New", 21) || inChallenge("CD10New", 22) || inChallenge("CD10New", 31) || inChallenge("CD10New", 32) || inChallenge("CD10New", 33) || inChallenge("CD10New", 42) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD2New", "CD3New", "CD4New", "CD5New", "CD6New", "CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    passiveGeneration() {
        let Gen = new Decimal(0)
        
        if(hasMilestone("CD2New", 6)) Gen = Gen.add(0.01)
        if(hasMilestone("CD2New", 8)) Gen = Gen.add(0.04)
        if(hasMilestone("CD5New", 0) || inChallenge("CD10New", 11)) Gen = Gen.add(0.20)
        if(hasMilestone("CD5New", 4)) Gen = Gen.add(0.25)
        if(hasMilestone("CD5New", 5)) Gen = Gen.add(0.5)
        if(hasUpgrade("CD11New", 22)) Gen = Gen.add(1)

        if(Gen.gt(0) && !(inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51))) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["BrInf"]
        
        if(hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"

        if(hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }
        
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your First Verse",
            body() { return "You Look at the Time and Realise you need to learn the Twelve Days of Christmas before Dec. 25th so you start Praticing." },
        },
        2: {
            title: "Your Second Verse",
            body() { return "You Realise That All Verses Contain the Previous Verse." },
        },
        3: {
            title: "Your Third Verse",
            body() { return "You Contune Trying." },
        },
        4: {
            title: "Your Fourth Verse",
            body() { return "You Feel like it's Repetitive." },
        },
        5: {
            title: "Your Fifth Verse",
            body() { return "You Still Get through it though." },
        },
        6: {
            title: "Your Sixth Verse",
            body() { return "You Are Doing Well." },
        },
        7: {
            title: "Your Seventh Verse",
            body() { return "You Are Proud of yourself." },
        },
        8: {
            title: "Your Eighth Verse",
            body() { return "You Are Going though with Ease." },
        },
        9: {
            title: "Your Ninth Verse",
            body() { return "You Are Great." },
        },
        11: {
            title: "Your Eleventh Verse",
            body() { return "You are Good at this. (We Skiped day 10 on some stuff cuz it was Way too OP)" },
        },
    },
    tabFormat: {
        "Upgrade Tree": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                ["display-text",
                function() { return 'Notice this is the New event And May be Rushed or Have Timewalls.' },
                { "color": "#ededed", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 11}, 2: {1: 21, 2: 22}, 3: {1: 31, 2: 32, 3: 33}, 4: {1: 41, 2: 42, 3: 43, 4: 44}, 5: {1: 51}, 6: {1: 61}}],
                "blank",
                "blank",
            ],
        },
        "Another Upgrade Tree": {
            content: [
                ["infobox", 2],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 1011}, 2: {1: 1021, 2: 1022}, 3: {1: 1031, 2: 1032, 3: 1033}, 4: {1: 1041, 2: 1042, 3: 1043, 4: 1044}, 5: {1: 1051, 2: 1052, 3: 1053, 4: 1054, 5: 1055}, 6: {1: 1061, 2: 1062, 3: 1063, 4: 1064, 5: 1065, 6: 1066}, 7: {1: 1071, 2: 1072}, 8: {1: 1081, 2: 1082}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD2New", 3) || inChallenge("CD10New", 11)},
        },
        "Third Upgrade Tree": {
            content: [
                ["infobox", 3],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 2011}, 2: {1: 2021, 2: 2022}, 3: {1: 2031, 2: 2032, 3: 2033}, 4: {1: 2041}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasChallenge("CD3New", 11) || inChallenge("CD10New", 11)},
        },
        "Fourth Upgrade Tree": {
            content: [
                ["infobox", 4],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 3011}, 2: {1: 3021, 2: 3022}, 3: {1: 3031}}],
                "blank",
                "blank",
            ],
            unlocked() {return getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 11)},
        },
        "Fifth Upgrade Tree": {
            content: [
                ["infobox", 5],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 4011}, 2: {1: 4021, 2: 4022}, 3: {1: 4031, 2: 4032, 3: 4033}, 4: {1: 4041, 2: 4042, 3: 4043, 4: 4044}, 5: {1: 4051}, 6: {1: 4061}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD5New", 0) || inChallenge("CD10New", 11)},
        },
        "Sixth Upgrade Tree": {
            content: [
                ["infobox", 6],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 5011}, 2: {1: 5021, 2: 5022}, 3: {1: 5031}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasChallenge("CD6New", 11) || inChallenge("CD10New", 11)},
        },
        "Seventh Upgrade Tree": {
            content: [
                ["infobox", 7],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 6011}, 2: {1: 6021, 2: 6022}, 3: {1: 6031, 2: 6032, 3: 6033}, 4: {1: 6041, 2: 6042, 3: 6043, 4: 6044}, 5: {1: 6051}, 6: {1: 6061}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11)},
        },
        "Eighth Upgrade Tree": {
            content: [
                ["infobox", 8],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 7011}, 2: {1: 7021, 2: 7022}, 3: {1: 7031, 2: 7032, 3: 7033}, 4: {1: 7041, 2: 7042, 3: 7043, 4: 7044}, 5: {1: 7051}, 6: {1: 7061}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD8New", 2) || inChallenge("CD10New", 11)},
        },
        "Ninth Upgrade Tree": {
            content: [
                ["infobox", 9],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 8011}, 2: {1: 8021, 2: 8022}, 3: {1: 8031, 2: 8032, 3: 8033}, 4: {1: 8041}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD8New", 10) || inChallenge("CD10New", 11)},
        },
        "Eleventh Upgrade Tree": {
            content: [
                ["infobox", 11],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#e5ff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 10011}, 2: {1: 10021, 2: 10022}, 3: {1: 10031, 2: 10032, 3: 10033}, 4: {1: 10041}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasUpgrade("CD11New", 41)},
        },
    },
    upgrades: {
        11: {
            title: "Simple Boost I #1",
            description() {
                return "x2 Pratice Time Gain"
            },
            cost: new Decimal(1),
            branches: [21],
        },
        21: {
            title: "Simple Boost II #2",
            description() {
                if(hasUpgrade(this.layer, 11)) return "x2 Pratice Time Gain again"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [22],
        },
        22: {
            title: "Simple Boost III #3",
            description() {
                if(hasUpgrade(this.layer, 21)) return "x1.5 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [31],
        },
        31: {
            title() {
                if(hasUpgrade(this.layer, 11)) return "Rational Boost I #4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 22)) return "x1.61 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [32],
        },
        32: {
            title() {
                if(hasUpgrade(this.layer, 21)) return "Rational Boost II #5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 31)) return "x2.79 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(5),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [33],
        },
        33: {
            title() {
                if(hasUpgrade(this.layer, 22)) return "Rational Boost III #6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 32)) return "x3.14 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(10),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [41],
        },
        41: {
            title() {
                if(hasUpgrade(this.layer, 31)) return "Layer Boost I #7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 33)) return "x2 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(25),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [42],
        },
        42: {
            title() {
                if(hasUpgrade(this.layer, 32)) return "Layer Boost II #8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 41)) return "x3.14 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(50),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [43],
        },
        43: {
            title() {
                if(hasUpgrade(this.layer, 33)) return "Layer Boost III #9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 42)) return "x2.79 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(175),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [44],
        },
        44: {
            title() {
                if(hasUpgrade(this.layer, 41)) return "Layer Boost IV #10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 43)) return "x1.61 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(350),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [51],
        },
        51: {
            title() {
                if(hasUpgrade(this.layer, 42)) return "Non-Static Boost I #11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 44)) return "CD1 Boosts Pratice Time Gain at A Slightly Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(2)

                let effect = player[this.layer].points.add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1042)) effect = effect.times(upgradeEffect(this.layer, 1042))

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(500),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        61: {
            title() {
                if(hasUpgrade(this.layer, 43)) return "Non-Static Boost II #12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 51)) return "Pratice Time Boosts CD1 Gain at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["PTNew"].points.add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1042)) effect = effect.times(upgradeEffect(this.layer, 1042))

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 44)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        1011: {
            title: "Simple Boost IV #A1",
            description() {
                return "x2.22 Pratice Time Gain"
            },
            cost: new Decimal(200e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1021],
        },
        1021: {
            title: "Mixed Boost I #A2",
            description() {
                if(hasUpgrade(this.layer, 1011)) return "x2 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(200e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1022],
        },
        1022: {
            title: "Mixed Boost II #A3",
            description() {
                if(hasUpgrade(this.layer, 1021)) return "x4 Pratice Time Gain and x3 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(500e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1031],
        },
        1031: {
            title() {
                if(hasUpgrade(this.layer, 1011)) return "Non-static Boost III #A4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1022)) return "CD2 Boosts Pratice Time Gain at a Boosted Rate"
                return "Locked"
            },
            effect() {
                let Base = new Decimal(3)

                let effect = new Decimal(Base).pow(player["CD2New"].points)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1022)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(10e6),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1032],
        },
        1032: {
            title() {
                if(hasUpgrade(this.layer, 1021)) return "Non-static Boost IV #A5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1031)) return "CD2 Boosts CD1 Gain at a Boosted Rate"
                return "Locked"
            },
            effect() {
                let Base = new Decimal(1.5)

                let effect = new Decimal(Base).pow(player["CD2New"].points)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1031)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e9),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1033],
        },
        1033: {
            title() {
                if(hasUpgrade(this.layer, 1022)) return "Non-static Boost V #A6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1032)) return "Pratice Time And CD1 Boost Eachother at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = player["PTNew"].points.add(player["CD1New"].points).add(1).log(LogA).add(1)

                if(hasUpgrade(this.layer, 1041)) effect = effect.times(upgradeEffect(this.layer, 1041))

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1032)) return "x" + format(this.effect()) + " Pratice Time and CD1 Gains"
                return ""
            },
            cost: new Decimal(25e9),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1041],
        },
        1041: {
            title() {
                if(hasUpgrade(this.layer, 1031)) return "Silly Boost I #A7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1033)) return "CD2 Boosts CD1 Upgrades #A4's, #A5's, and #A6's Boosts"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = player["CD2New"].points.add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1033)) return "x" + format(this.effect()) + " CD1 Upgrades #A4's, #A5's, and #A6's Boosts"
                return ""
            },
            cost: new Decimal(10e12),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1042],
        },
        1042: {
            title() {
                if(hasUpgrade(this.layer, 1032)) return "Silly Boost II #A8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1041)) return "CD1 Boosts CD1 #11's and #12's Boost at a Super Reduced Rate"
                return "Locked"
            },
            effect() {
                let ExpA = new Decimal(0.5)
                
                let LogA = new Decimal(10)

                let effect = player["CD1New"].points.pow(ExpA).add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1041)) return "x" + format(this.effect()) + " CD1 Upgrades #11's and #12's Boosts"
                return ""
            },
            cost: new Decimal(10e12),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1043],
        },
        1043: {
            title() {
                if(hasUpgrade(this.layer, 1033)) return "Silly Boost III #A9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1042)) return "Boosts Next Upgrade's Boost By 2"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(2)

                if(hasUpgrade(this.layer, 1044)) effect = effect.times(upgradeEffect(this.layer, 1044))
                if(hasUpgrade(this.layer, 1072)) effect = effect.times(upgradeEffect(this.layer, 1072))
                if(hasUpgrade(this.layer, 5021)) effect = effect.times(upgradeEffect(this.layer, 5021))
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1042)) return "x" + format(this.effect()) + " CD1 Upgrades #A10's Boost"
                return ""
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1044],
        },
        1044: {
            title() {
                if(hasUpgrade(this.layer, 1041)) return "Silly Boost IV #A10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1043)) return "Boosts Previous Upgrade's Boost By 1.1"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(1.1)

                if(hasUpgrade(this.layer, 1043)) effect = effect.times(upgradeEffect(this.layer, 1043))
                if(hasUpgrade(this.layer, 1071)) effect = effect.times(upgradeEffect(this.layer, 1071))
                if(hasUpgrade(this.layer, 5022)) effect = effect.times(upgradeEffect(this.layer, 5022))
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1043)) return "x" + format(this.effect()) + " CD1 Upgrades #A9's Boost"
                return ""
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1051],
        },
        1051: {
            title() {
                if(hasUpgrade(this.layer, 1042)) return "Big Boost I #A11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1044)) return "x11.1 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(10e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1052],
        },
        1052: {
            title() {
                if(hasUpgrade(this.layer, 1043)) return "Big Boost II #A12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1051)) return "x11.1 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(100e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1053],
        },
        1053: {
            title() {
                if(hasUpgrade(this.layer, 1044)) return "Big Boost III #A13"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1052)) return "x11.1 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(50e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1054],
        },
        1054: {
            title() {
                if(hasUpgrade(this.layer, 1051)) return "Big Boost IV #A14"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1053)) return "x7.89 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2e24),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1055],
        },
        1055: {
            title() {
                if(hasUpgrade(this.layer, 1052)) return "Big Boost V #A15"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1054)) return "x10 CD1 Gain and x9.99 Pratice Time"
                return "Locked"
            },
            cost: new Decimal(100e24),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1061],
        },
        1061: {
            title() {
                if(hasUpgrade(this.layer, 1053)) return "Slow Progression I #A16"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1055)) return "x1.1 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(5e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1062],
        },
        1062: {
            title() {
                if(hasUpgrade(this.layer, 1054)) return "Slow Progression II #A17"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1061)) return "x1.33 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(10e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1063],
        },
        1063: {
            title() {
                if(hasUpgrade(this.layer, 1055)) return "Slow Progression III #A18"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1062)) return "x1.5 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(20e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1064],
        },
        1064: {
            title() {
                if(hasUpgrade(this.layer, 1061)) return "Slow Progression IV #A19"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1063)) return "x1.99 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(50e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1065],
        },
        1065: {
            title() {
                if(hasUpgrade(this.layer, 1062)) return "Slow Progression V #A20"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1064)) return "x2.001 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(200e27),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1066],
        },
        1066: {
            title() {
                if(hasUpgrade(this.layer, 1063)) return "Slow Progression VI #A21"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1065)) return "x2.209 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(1e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1071],
        },
        1071: {
            title() {
                if(hasUpgrade(this.layer, 1064)) return "Silly Boost V #A22"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1066)) return "CD1 Upgrade #A10's Boost Boosts Itself at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = new Decimal(upgradeEffect(this.layer, 1044)).add(1).log(LogA).add(1)
                
                if(hasUpgrade(this.layer, 5021)) effect = effect.times(upgradeEffect(this.layer, 5021))
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1066)) return "x" + format(this.effect()) + " CD1 #A10's Boost"
                return ""
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1072],
        },
        1072: {
            title() {
                if(hasUpgrade(this.layer, 1065)) return "Silly Boost VI #A23"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1071)) return "CD1 Upgrade #A9's Boost Boosts Itself at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)

                let effect = new Decimal(upgradeEffect(this.layer, 1043)).add(1).log(LogA).add(1)
                
                if(hasUpgrade(this.layer, 5022)) effect = effect.times(upgradeEffect(this.layer, 5022))
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 1071)) return "x" + format(this.effect()) + " CD1 #A9's Boost"
                return ""
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1081],
        },
        1081: {
            title() {
                if(hasUpgrade(this.layer, 1066)) return "Big Boost VI #A24"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1072)) return "x11 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1082],
        },
        1082: {
            title() {
                if(hasUpgrade(this.layer, 1071)) return "Big Boost VII #A25"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1081)) return "x11 Pratice Time and CD1 Gains again"
                return "Locked"
            },
            cost: new Decimal(300e30),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD2New", 3) || inChallenge("CD10New", 11))},
            branches: [1082],
        },
        2011: {
            title: "Begining Boost I #B1",
            description() {
                return "x1.5 Pratice Time Gain"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2021],
        },
        2021: {
            title: "Begining Boost II #B2",
            description() {
                if(hasUpgrade(this.layer, 2011)) return "x2 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2022],
        },
        2022: {
            title: "Begining Boost III #B3",
            description() {
                if(hasUpgrade(this.layer, 2021)) return "x1.1 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2031],
        },
        2031: {
            title() {
                if(hasUpgrade(this.layer, 2011)) return "Changing Boost I #B4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2022)) return "CD1 Boosts Pratice Time Gain at a Major Reduced Rate"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player[this.layer].points.pow(Exp).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2022)) return "x" + format(this.effect()) + " Pratice Time Gain"
                return ""
            },
            cost: new Decimal(2),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2032],
        },
        2032: {
            title() {
                if(hasUpgrade(this.layer, 2021)) return "Changing Boost II #B5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2031)) return "Pratice Time Boosts CD1 Gain at a Major Reduced Rate"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player["PTNew"].points.pow(Exp).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2031)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(5),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2033],
        },
        2033: {
            title() {
                if(hasUpgrade(this.layer, 2022)) return "Changing Boost III #B6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2032)) return "Pratice Time And CD1 Boost Eachother at a Major Reduced Rate"
                return "Locked"
            },
            effect() {
                let Exp = new Decimal(0.1)

                let effect = player["PTNew"].points.add(player["CD1New"].points).pow(Exp).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 2032)) return "x" + format(this.effect()) + " Pratice Time and CD1 Gains"
                return ""
            },
            cost: new Decimal(10),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2041],
        },
        2041: {
            title() {
                if(hasUpgrade(this.layer, 2031)) return "Mega Boost I #B7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2033)) return "x10 Practice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(25),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD3New", 11) || inChallenge("CD10New", 11))},
            branches: [2041],
        },
        3011: {
            title: "Small Boost I #C1",
            description() {
                return "x1.25 Pratice Time and CD1 Gains"
            },
            cost: new Decimal(1e70),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 11))},
            branches: [3021],
        },
        3021: {
            title: "Small Boost II #C2",
            description() {
                if(hasUpgrade(this.layer, 3011)) return "x1.5 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(1e70),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 11))},
            branches: [3022],
        },
        3022: {
            title: "Small Boost III #C3",
            description() {
                if(hasUpgrade(this.layer, 3021)) return "x1.75 Pratice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(2e70),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 11))},
            branches: [3031],
        },
        3031: {
            title() {
                if(hasUpgrade(this.layer, 3021)) return "Small Boost IV #C4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 3022)) return "x2 Practice Time and CD1 Gains"
                return "Locked"
            },
            cost: new Decimal(3.33e75),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 11))},
            branches: [3031],
        },
        4011: {
            title: "Simple Boost IV #D1",
            description() {
                return "x2 Pratice Time Gain"
            },
            cost: new Decimal(1e98),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4021],
        },
        4021: {
            title: "Simple Boost V #D2",
            description() {
                if(hasUpgrade(this.layer, 4011)) return "x2 Pratice Time Gain again"
                return "Locked"
            },
            cost: new Decimal(1e99),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4022],
        },
        4022: {
            title: "Simple Boost VI #D3",
            description() {
                if(hasUpgrade(this.layer, 4021)) return "x1.5 Pratice Time Gain"
                return "Locked"
            },
            cost: new Decimal(1e100),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4031],
        },
        4031: {
            title() {
                if(hasUpgrade(this.layer, 4011)) return "Rational Boost IV #D4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4022)) return "x1.61 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e101),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4032],
        },
        4032: {
            title() {
                if(hasUpgrade(this.layer, 4021)) return "Rational Boost V #D5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4031)) return "x2.79 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e101),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4033],
        },
        4033: {
            title() {
                if(hasUpgrade(this.layer, 4022)) return "Rational Boost VI #D6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4032)) return "x3.14 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e102),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4041],
        },
        4041: {
            title() {
                if(hasUpgrade(this.layer, 4031)) return "Layer Boost I #D7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4033)) return "x2 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e102),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4042],
        },
        4042: {
            title() {
                if(hasUpgrade(this.layer, 4032)) return "Layer Boost VI #D8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4041)) return "x3.14 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e103),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4043],
        },
        4043: {
            title() {
                if(hasUpgrade(this.layer, 4033)) return "Layer Boost VII #D9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4042)) return "x2.79 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e105),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4044],
        },
        4044: {
            title() {
                if(hasUpgrade(this.layer, 4041)) return "Layer Boost VIII #D10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4043)) return "x1.61 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e108),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4051],
        },
        4051: {
            title() {
                if(hasUpgrade(this.layer, 4042)) return "Non-Static Boost VI #D11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4044)) return "CD1 Boosts CD4 Gain at a Super Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(20)

                let ExpA = new Decimal(0.5)

                let effect = player[this.layer].points.add(1).log(LogA).add(1).pow(ExpA)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 4044)) return "x" + format(this.effect()) + " CD4 Gain"
                return ""
            },
            cost: new Decimal(1e113),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4061],
        },
        4061: {
            title() {
                if(hasUpgrade(this.layer, 4043)) return "Non-Static Boost VII #D12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 4051)) return "Pratice Time Boosts CD4 Gain at a Super Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(100)

                let ExpA = new Decimal(0.5)

                let effect = player["PTNew"].points.add(1).log(LogA).add(1).pow(ExpA)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 4051)) return "x" + format(this.effect()) + " CD4 Gain"
                return ""
            },
            cost: new Decimal(1e118),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD5New", 0) || inChallenge("CD10New", 11))},
            branches: [4061],
        },
        5011: {
            title: "Non-Static Boost VIII #E1",
            description() {
                return "CD4 Boosts Practice Time Gain at a Reduced Rate"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["CD4New"].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " Practice Time Gain"
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD6New", 11) || inChallenge("CD10New", 11))},
            branches: [5021],
        },
        5021: {
            title: "Silly Boost VII #E2",
            description() {
                if(hasUpgrade(this.layer, 5011)) return "CD1 Upgrade #A9's Boost Boosts Itself and Upgrade #A22's Boost at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)
                
                let ExpA = new Decimal(0.5)

                let effect = new Decimal(upgradeEffect(this.layer, 1043)).add(1).log(LogA).add(1).pow(ExpA)
                
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5011)) return "x" + format(this.effect()) + " Practice Time Gain"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD6New", 11) || inChallenge("CD10New", 11))},
            branches: [5022],
        },
        5022: {
            title: "Silly Boost VIII #E3",
            description() {
                if(hasUpgrade(this.layer, 5021)) return "CD1 Upgrade #A10's Boost Boosts Itself and Upgrade #A23's Boost at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(5)
                
                let ExpA = new Decimal(0.5)

                let effect = new Decimal(upgradeEffect(this.layer, 1044)).add(1).log(LogA).add(1).pow(ExpA)
                
                if(hasUpgrade(this.layer, 6043)) effect = effect.times(7.77)
                if(hasUpgrade(this.layer, 7043)) effect = effect.times(upgradeEffect(this.layer, 7043))

                let effectPow = new Decimal(1)

                if(hasUpgrade("CD7New", 1041)) effectPow = effectPow.times(2)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5021)) return "x" + format(this.effect()) + " CD1 Upgrade #A10's and Upgrade #A23's Boosts"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD6New", 11) || inChallenge("CD10New", 11))},
            branches: [5031],
        },
        5031: {
            title() {
                if(hasUpgrade(this.layer, 5011)) return "Non-Static Boost IX #E4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 5022)) return "CD4 Boosts CD1 Gain at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let LogA = new Decimal(10)

                let effect = player["CD4New"].points.add(1).log(LogA).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 5022)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e138),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasChallenge("CD6New", 11) || inChallenge("CD10New", 11))},
            branches: [5031],
        },
        6011: {
            title: "Seven Boost I #F1",
            description() {
                return "x7.77 Pratice Time Gain"
            },
            cost: new Decimal(1e169),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6021],
        },
        6021: {
            title: "Seven Boost II #F2",
            description() {
                if(hasUpgrade(this.layer, 6011)) return "x7.77 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(1e172),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6022],
        },
        6022: {
            title: "Seven Boost III #F3",
            description() {
                if(hasUpgrade(this.layer, 6021)) return "/7.77 CD2's Requirement"
                return "Locked"
            },
            cost: new Decimal(1e174),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6031],
        },
        6031: {
            title() {
                if(hasUpgrade(this.layer, 6011)) return "Seven Boost IV #F4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6022)) return "/7.77 CD3's Requirement"
                return "Locked"
            },
            cost: new Decimal(1e174),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6032],
        },
        6032: {
            title() {
                if(hasUpgrade(this.layer, 6021)) return "Seven Boost V #F5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6031)) return "x7.77 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal(1e174),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6033],
        },
        6033: {
            title() {
                if(hasUpgrade(this.layer, 6022)) return "Seven Boost VI #F6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6032)) return "/7.77 CD5's Requirement"
                return "Locked"
            },
            cost: new Decimal(1e180),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6041],
        },
        6041: {
            title() {
                if(hasUpgrade(this.layer, 6031)) return "Seven Boost VII #F7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6033)) return "x7.77 Practice Time, CD1, and CD4 Gains"
                return "Locked"
            },
            cost: new Decimal(1e180),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6042],
        },
        6042: {
            title() {
                if(hasUpgrade(this.layer, 6032)) return "Seven Boost VIII #F8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6041)) return "/7.77 CD6's Requirement"
                return "Locked"
            },
            cost: new Decimal(1e190),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6043],
        },
        6043: {
            title() {
                if(hasUpgrade(this.layer, 6033)) return "Seven Boost IX #F9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6042)) return "x7.77 CD1 Upgrades #A9's, #A10's, #A22's, #A23's, #E2's, and #E3's Boosts"
                return "Locked"
            },
            cost: new Decimal(1e190),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6044],
        },
        6044: {
            title() {
                if(hasUpgrade(this.layer, 6041)) return "Seven Boost X #F10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6043)) return "x7.77 CD7 Gain"
                return "Locked"
            },
            cost: new Decimal(1e108),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6051],
        },
        6051: {
            title() {
                if(hasUpgrade(this.layer, 6042)) return "Non-Boost I #F11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6044)) return "Nothing.. For now"
                return "Locked"
            },
            cost: new Decimal(1e113),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6061],
        },
        6061: {
            title() {
                if(hasUpgrade(this.layer, 6043)) return "Non-Boost II #F12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 6051)) return "Nothing again.. For now"
                return "Locked"
            },
            cost: new Decimal(1e118),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasUpgrade("CD7New", 41) || inChallenge("CD10New", 11))},
            branches: [6061],
        },
        7011: {
            title: "Special Boost I #G1",
            description() {
                return "Total Bought CD1 Upgrades Boost CD1"
            },
            effect() {

                let effect = new Decimal(player["CD1New"].upgrades.length).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD1 Gain"
            },
            cost: new Decimal(1e265),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7021],
        },
        7021: {
            title: "Special Boost II #G2",
            description() {
                if(hasUpgrade(this.layer, 7011)) return "Total Completed CD2 Milestone Decrease CD2's Requirement"
                return "Locked"
            },
            effect() {
                let ExpA = new Decimal(0.5)

                let effect = new Decimal(player["CD2New"].milestones.length).add(1)

                let effectPow = new Decimal(-1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7011)) return "/" + format(this.effect().pow(-1)) + " CD2's Requirement"
                return ""
            },
            cost: new Decimal(1e270),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7022],
        },
        7022: {
            title: "Special Boost III #G3",
            description() {
                if(hasUpgrade(this.layer, 7021)) return "CD3 Decrease CD3's Requirement"
                return "Locked"
            },
            effect() {
                let effect = player["CD3New"].points.add(1)

                let effectPow = new Decimal(-1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7021)) return "/" + format(this.effect().pow(-1)) + " CD3's Requirement"
                return ""
            },
            cost: new Decimal(1e272),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7031],
        },
        7031: {
            title() {
                if(hasUpgrade(this.layer, 7011)) return "Special Boost IV #G4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7022)) return "Total CD4's Buyables amounts Boosts CD4 Gain at a Reduced Rate"
                return "Locked"
            },
            effect() {
                let ExpA = new Decimal(0.5)

                let amount = new Decimal(0)

                for (let index = 11; index < 62; index++) {
                    if(layers["CD4New"].buyables[index]) {
                        amount = amount.add(getBuyableAmount("CD4New", index))
                    }
                }

                let effect = amount.add(1).pow(ExpA)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7022)) return "x" + format(this.effect()) + " CD4 Gain"
                return ""
            },
            cost: new Decimal(1e275),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7032],
        },
        7032: {
            title() {
                if(hasUpgrade(this.layer, 7021)) return "Special Boost V #G5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7031)) return "Total Completed CD5 Milestone Decrease CD5's Requirement"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(player["CD5New"].milestones.length).add(1)

                let effectPow = new Decimal(-1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7021)) return "/" + format(this.effect().pow(-1)) + " CD5's Requirement"
                return ""
            },
            cost: new Decimal(1e280),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7033],
        },
        7033: {
            title() {
                if(hasUpgrade(this.layer, 7022)) return "Special Boost VI #G6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7032)) return "CD6 Decrease CD6's Requirement"
                return "Locked"
            },
            effect() {
                let effect = player["CD6New"].points.add(1)

                let effectPow = new Decimal(-1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7021)) return "/" + format(this.effect().pow(-1)) + " CD3's Requirement"
                return ""
            },
            cost: new Decimal(1e282),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7041],
        },
        7041: {
            title() {
                if(hasUpgrade(this.layer, 7031)) return "Special Boost VII #G7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7033)) return "Total Bought CD7 Upgrades Boost CD7"
                return "Locked"
            },
            effect() {

                let effect = new Decimal(player["CD7New"].upgrades.length).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7033)) return "x" + format(this.effect()) + " CD1 Gain"
                return ""
            },
            cost: new Decimal(1e292),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7042],
        },
        7042: {
            title() {
                if(hasUpgrade(this.layer, 7032)) return "Special Boost VIII #G8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7041)) return "Total Completed CD8 Milestone Decrease CD8's Requirement"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(player["CD8New"].milestones.length).add(1)

                let effectPow = new Decimal(-1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7021)) return "/" + format(this.effect().pow(-1)) + " CD8's Requirement"
                return ""
            },
            cost: new Decimal(1e292),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7043],
        },
        7043: {
            title() {
                if(hasUpgrade(this.layer, 7033)) return "Special Boost IX #G9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7042)) return "Total CD1 Upgrades Boost Upgrades CD1 #A9's, #A10's, #A22's, #A23's, #E2's, and #E3's Boosts"
                return "Locked"
            },
            effect() {

                let effect = new Decimal(player["CD1New"].upgrades.length).add(1)

                let effectPow = new Decimal(1)

                if(hasUpgrade(this.layer, 7044)) effectPow = effectPow.times(1.01)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                if(hasUpgrade(this.layer, 7042)) return "x" + format(this.effect()) + " CD1 Upgrades #A9's, #A10's, #A22's, #A23's, #E2's, and #E3's Boosts"
                return ""
            },
            cost: new Decimal(1e295),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7044],
        },
        7044: {
            title() {
                if(hasUpgrade(this.layer, 7041)) return "Special Boost X #G10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7043)) return "^1.01 All Non-Static CD1 Upgrades' Boosts"
                return "Locked"
            },
            cost: new Decimal(1e295),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7051],
        },
        7051: {
            title() {
                if(hasUpgrade(this.layer, 7042)) return "Mystery Boost I #G11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7051)) return "^1.01 CD7 Gain"
                if(hasUpgrade(this.layer, 7044)) return "???"
                return "Locked"
            },
            cost: new Decimal(1e297),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7061],
        },
        7061: {
            title() {
                if(hasUpgrade(this.layer, 7061)) return "Trolled I #G12"
                if(hasUpgrade(this.layer, 7043)) return "Non-Boost III #G12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 7061)) return "/10 CD8 Requirement"
                if(hasUpgrade(this.layer, 7051)) return "Nothing.. but increase the Upgrade Count"
                return "Locked"
            },
            cost: new Decimal(1e298),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 2) || inChallenge("CD10New", 11))},
            branches: [7061],
        },
        8011: {
            title: "RNG Boost I #H1",
            description() {
                return "xRNG(1-10) Boosts CD1"
            },
            effect() {
                let effect = new Decimal(Math.random()).times(9).add(1)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD1 Gain"
            },
            cost: new Decimal("e345"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8021],
        },
        8021: {
            title: "RNG Boost II #H2",
            description() {
                if(hasUpgrade(this.layer, 8011)) return "xRNG(1-10) Boosts CD4"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(Math.random()).times(9).add(1)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD4 Gain"
            },
            cost: new Decimal("e350"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8022],
        },
        8022: {
            title: "RNG Boost III #H3",
            description() {
                if(hasUpgrade(this.layer, 8021)) return "xRNG(1-10) Boosts CD7"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(Math.random()).times(9).add(1)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD7 Gain"
            },
            cost: new Decimal("e355"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8031],
        },
        8031: {
            title() {
                if(hasUpgrade(this.layer, 8011)) return "Inflation Madness I #H4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 8022)) return "x1e25 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal("e11000"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8032],
        },
        8032: {
            title() {
                if(hasUpgrade(this.layer, 8021)) return "Inflation Madness II #H5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 8031)) return "x1e1e3 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal("e11111"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8033],
        },
        8033: {
            title() {
                if(hasUpgrade(this.layer, 8022)) return "Inflation Madness III #H6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 8032)) return "x1e100 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal("e12500"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8041],
        },
        8041: {
            title() {
                if(hasUpgrade(this.layer, 8031)) return "Inflation Madness IV #H7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 8033)) return "Break Infinity on CD9"
                return "Locked"
            },
            onPurchase() {
                player["CD9New"].BrInf = true
            },
            cost: new Decimal("e13000"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && (hasMilestone("CD8New", 10) || inChallenge("CD10New", 11))},
            branches: [8041],
        },
        10011: {
            title: "Math Boost I #J1",
            description() {
                return "(10^10^((Cos(x) = x) + 1))^10 Boost CD1 Gain"
            },
            effect() {
                let effect = new Decimal(10).pow(new Decimal(10).pow(1.739085)).pow(10)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD1 Gain"
            },
            cost: new Decimal("e1e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10021],
        },
        10021: {
            title: "Math Boost II #J2",
            description() {
                if(hasUpgrade(this.layer, 10011)) return "Sum x from 1 to 100 of 1/x + 1 Boost CD11 Gain"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(6.18737751764)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " CD11 Gain"
            },
            cost: new Decimal("e1.1e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10022],
        },
        10022: {
            title: "Math Boost III #J3",
            description() {
                if(hasUpgrade(this.layer, 10021)) return "(10^10^(Integral of e^x from -inf to 1))^10 Boosts Practice Time"
                return "Locked"
            },
            effect() {
                let effect = new Decimal(10).pow(new Decimal(10).pow(2.79)).pow(10)
                
                let effectPow = new Decimal(1)

                effect = effect.pow(effectPow)

                return effect
            },
            effectDisplay() {
                return "x" + format(this.effect()) + " Practice Time Gain"
            },
            cost: new Decimal("e1.2e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10031],
        },
        10031: {
            title() {
                if(hasUpgrade(this.layer, 10011)) return "Inflation Madness V #J4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 10022)) return "^1.1 Practice Time Gain"
                return "Locked"
            },
            cost: new Decimal("e1.3e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10032],
        },
        10032: {
            title() {
                if(hasUpgrade(this.layer, 10021)) return "Inflation Madness VI #J5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 10031)) return "^1.1 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal("e1.5e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10033],
        },
        10033: {
            title() {
                if(hasUpgrade(this.layer, 10022)) return "Inflation Madness VII #J6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 10032)) return "^1.1 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal("e1.75e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10041],
        },
        10041: {
            title() {
                if(hasUpgrade(this.layer, 10031)) return "Inflation Madness VIII #J7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 10033)) return "^1.1 CD7 Gain"
                return "Locked"
            },
            cost: new Decimal("e2e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 41)},
            branches: [10041],
        },
    },
    automate() {
        if(player[this.layer].points.gt(1.79e308) && !player[this.layer].BrInf) player[this.layer].points = new Decimal(1.79e308)
        if((hasMilestone("CD2New", 12)) || getBuyableAmount("CD4New", 11).gte(4) || hasUpgrade("CD7New", 21) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 11)
            buyUpgrade(this.layer, 21)
            buyUpgrade(this.layer, 22)
            buyUpgrade(this.layer, 31)
            buyUpgrade(this.layer, 32)
            buyUpgrade(this.layer, 33)
            buyUpgrade(this.layer, 41)
            buyUpgrade(this.layer, 42)
            buyUpgrade(this.layer, 43)
            buyUpgrade(this.layer, 44)
            buyUpgrade(this.layer, 51)
            buyUpgrade(this.layer, 61)
        }
        if(getBuyableAmount("CD4New", 11).gte(8) || hasUpgrade("CD7New", 21) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 1011)
            buyUpgrade(this.layer, 1021)
            buyUpgrade(this.layer, 1022)
            buyUpgrade(this.layer, 1031)
            buyUpgrade(this.layer, 1032)
            buyUpgrade(this.layer, 1033)
            buyUpgrade(this.layer, 1041)
            buyUpgrade(this.layer, 1042)
            buyUpgrade(this.layer, 1043)
            buyUpgrade(this.layer, 1044)
            buyUpgrade(this.layer, 1051)
            buyUpgrade(this.layer, 1052)
            buyUpgrade(this.layer, 1053)
            buyUpgrade(this.layer, 1054)
            buyUpgrade(this.layer, 1055)
            buyUpgrade(this.layer, 1061)
            buyUpgrade(this.layer, 1062)
            buyUpgrade(this.layer, 1063)
            buyUpgrade(this.layer, 1064)
            buyUpgrade(this.layer, 1065)
            buyUpgrade(this.layer, 1066)
            buyUpgrade(this.layer, 1071)
            buyUpgrade(this.layer, 1072)
            buyUpgrade(this.layer, 1081)
            buyUpgrade(this.layer, 1082)
        }
        if(hasMilestone("CD5New", 0) || hasUpgrade("CD7New", 21) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 2011)
            buyUpgrade(this.layer, 2021)
            buyUpgrade(this.layer, 2022)
            buyUpgrade(this.layer, 2031)
            buyUpgrade(this.layer, 2032)
            buyUpgrade(this.layer, 2033)
            buyUpgrade(this.layer, 2041)
        }
        if(hasMilestone("CD2New", 16) || hasUpgrade("CD7New", 21) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 3011)
            buyUpgrade(this.layer, 3021)
            buyUpgrade(this.layer, 3022)
            buyUpgrade(this.layer, 3031)
        }
        if(hasMilestone("CD5New", 4) || hasUpgrade("CD7New", 21) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 4011)
            buyUpgrade(this.layer, 4021)
            buyUpgrade(this.layer, 4022)
            buyUpgrade(this.layer, 4031)
            buyUpgrade(this.layer, 4032)
            buyUpgrade(this.layer, 4033)
            buyUpgrade(this.layer, 4041)
            buyUpgrade(this.layer, 4042)
            buyUpgrade(this.layer, 4043)
            buyUpgrade(this.layer, 4044)
            buyUpgrade(this.layer, 4051)
            buyUpgrade(this.layer, 4061)
        }
        if(hasMilestone("CD2New", 17) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 5011)
            buyUpgrade(this.layer, 5021)
            buyUpgrade(this.layer, 5022)
            buyUpgrade(this.layer, 5031)
        }
        if(hasMilestone("CD2New", 18) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 6011)
            buyUpgrade(this.layer, 6021)
            buyUpgrade(this.layer, 6022)
            buyUpgrade(this.layer, 6031)
            buyUpgrade(this.layer, 6032)
            buyUpgrade(this.layer, 6033)
            buyUpgrade(this.layer, 6041)
            buyUpgrade(this.layer, 6042)
            buyUpgrade(this.layer, 6043)
            buyUpgrade(this.layer, 6044)
            buyUpgrade(this.layer, 6051)
            buyUpgrade(this.layer, 6061)
        }
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 21)) {
            buyUpgrade(this.layer, 7011)
            buyUpgrade(this.layer, 7021)
            buyUpgrade(this.layer, 7022)
            buyUpgrade(this.layer, 7031)
            buyUpgrade(this.layer, 7032)
            buyUpgrade(this.layer, 7033)
            buyUpgrade(this.layer, 7041)
            buyUpgrade(this.layer, 7042)
            buyUpgrade(this.layer, 7043)
            buyUpgrade(this.layer, 7044)
            buyUpgrade(this.layer, 7051)
            buyUpgrade(this.layer, 7061)
            buyUpgrade(this.layer, 8011)
            buyUpgrade(this.layer, 8021)
            buyUpgrade(this.layer, 8022)
            buyUpgrade(this.layer, 8031)
            buyUpgrade(this.layer, 8032)
            buyUpgrade(this.layer, 8033)
            buyUpgrade(this.layer, 8041)
        }
        if(hasMilestone("CD8New", 21)) {
            buyUpgrade(this.layer, 10011)
            buyUpgrade(this.layer, 10021)
            buyUpgrade(this.layer, 10022)
            buyUpgrade(this.layer, 10031)
            buyUpgrade(this.layer, 10032)
            buyUpgrade(this.layer, 10033)
            buyUpgrade(this.layer, 10041)
        }
    },
})

addLayer("CD2New", {
    name: "Turtle Doves",
    symbol: "CD2",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#2bff00",
    requires: new Decimal(5e3),
    resource: "Turtle Doves",
    baseResource: "CD1",
    baseAmount() {return player['CD1New'].points},
    type: "static",
    exponent() {
        let Exp = new Decimal(2)

        if(hasChallenge("CD6New", 21)) Exp = Exp.add(-0.025)

        if(hasUpgrade("CD7New", 42)) Exp = Exp.add(-0.025)
            
        if(hasUpgrade("CD8New", 18)) Exp = Exp.add(-0.025)

        return Exp
    },
    base: 1.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD1New", 6022)) mult = mult.times(1/7.77)
            
        if(hasUpgrade("CD1New", 7021)) mult = mult.times(upgradeEffect('CD1New', 7021))

        if(hasChallenge("CD3New", 32)) mult = mult.times(1e-3)

        if(getBuyableAmount("CD4New", 21).gte(1)) mult = mult.times(buyableEffect("CD4New", 21))

        if(hasMilestone("CD5New", 1)) mult = mult.times(1e-3)

        if(hasUpgrade("CD7New", 11)) mult = mult.times(1/10)
        if(hasUpgrade("CD7New", 21)) mult = mult.times(1/4)

        if(getBuyableAmount("CD9New", 21).gte(1)) mult = mult.times(buyableEffect("CD9New", 21))
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/25)
        if(hasUpgrade("CD11New", 21)) mult = mult.times(1/10)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(5e3) || player[this.layer].points.gte(1)},
    deactivated() {return inChallenge("CD3New", 21) || inChallenge("CD3New", 22) || inChallenge("CD3New", 32) || inChallenge("CD6New", 21) || inChallenge("CD6New", 22) || inChallenge("CD6New", 31) || inChallenge("CD6New", 32) || inChallenge("CD6New", 33) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51) || inChallenge("CD10New", 11) || inChallenge("CD10New", 22) || inChallenge("CD10New", 31) || inChallenge("CD10New", 32) || inChallenge("CD10New", 33) || inChallenge("CD10New", 41) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD4New", "CD5New", "CD6New", "CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    resetsNothing: true,
    autoPrestige() {return hasMilestone(this.layer, 11) || hasUpgrade("CD7New", 21) || getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    canBuyMax() {return hasMilestone("CD5New", 1) || hasUpgrade("CD7New", 21) || getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(hasMilestone(this.layer, 8) || getBuyableAmount("CD4New", 22).gte(4) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"
        
        if(getBuyableAmount("CD4New", 22).gte(8) || hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        
        if(hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Second Verse",
            body() { return "You start and you fail you thought it would be simular to the first one but no." },
        },
    },
    tabFormat: {
        "Milestones": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#2bff00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
            ],
        },
    },
    milestones: {
        0: {
            requirementDescription() {
                return "1 Turtle Dove"
            },
            effectDescription() {
                return 'x5 Pratice Time Gain'
            },
            done() { return player[this.layer].points.gte(1) },
        },
        1: {
            requirementDescription() {
                return "2 Turtle Doves"
            },
            effectDescription() {
                return 'x1.5 Pratice Time and CD1 Gains'
            },
            done() { return player[this.layer].points.gte(2) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        2: {
            requirementDescription() {
                return "3 Turtle Doves"
            },
            effectDescription() {
                return 'x2 Pratice Time Gain and x1.5 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(3) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        3: {
            requirementDescription() {
                return "4 Turtle Doves"
            },
            effectDescription() {
                return 'Unlock a Second CD1 Tree'
            },
            done() { return player[this.layer].points.gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        4: {
            requirementDescription() {
                return "5 Turtle Doves"
            },
            effectDescription() {
                return 'x4 CD1 Gain And x2 Pratice Time Gain'
            },
            done() { return player[this.layer].points.gte(5) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        5: {
            requirementDescription() {
                return "6 Turtle Doves"
            },
            effectDescription() {
                return 'x1.1 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(6) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        6: {
            requirementDescription() {
                return "7 Turtle Doves"
            },
            effectDescription() {
                return 'Gain +1% of CD1 Gain/s (+1% CD1/s)'
            },
            done() { return player[this.layer].points.gte(7) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        7: {
            requirementDescription() {
                return "8 Turtle Doves"
            },
            effectDescription() {
                return 'x3 Pratice Time and CD1 Gains'
            },
            done() { return player[this.layer].points.gte(8) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        8: {
            requirementDescription() {
                return "9 Turtle Doves"
            },
            effectDescription() {
                return '+4% CD1/s'
            },
            done() { return player[this.layer].points.gte(9) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        9: {
            requirementDescription() {
                return "10 Turtle Doves"
            },
            effectDescription() {
                return 'Keep CD1 Upgrades On This Reset'
            },
            done() { return player[this.layer].points.gte(10) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        10: {
            requirementDescription() {
                return "11 Turtle Doves"
            },
            effectDescription() {
                return 'x5 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(11) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        11: {
            requirementDescription() {
                return "12 Turtle Doves"
            },
            effectDescription() {
                return 'Autoreset For this Layer'
            },
            done() { return player[this.layer].points.gte(12) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        12: {
            requirementDescription() {
                return "17 Turtle Doves"
            },
            effectDescription() {
                return 'Autobuy The First Upgrade Tree and /1e22 CD3 Requirement'
            },
            done() { return player[this.layer].points.gte(17) && (hasChallenge("CD3New", 12) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasChallenge("CD3New", 12) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        13: {
            requirementDescription() {
                return "18 Turtle Doves"
            },
            effectDescription() {
                return 'CD3 Resets Nothing'
            },
            done() { return player[this.layer].points.gte(18) && (hasChallenge("CD3New", 12) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasChallenge("CD3New", 12) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        14: {
            requirementDescription() {
                return "21 Turtle Doves"
            },
            effectDescription() {
                return 'x3 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(21) && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        15: {
            requirementDescription() {
                return "22 Turtle Doves"
            },
            effectDescription() {
                return 'x1.2 CD4 Gain'
            },
            done() { return player[this.layer].points.gte(22) && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (getBuyableAmount("CD4New", 31).gte(4) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        16: {
            requirementDescription() {
                return "30 Turtle Doves"
            },
            effectDescription() {
                return 'x2.1 CD1 Gain and Autobuy the Fourth Tree'
            },
            done() { return player[this.layer].points.gte(30) && (hasMilestone("CD5New", 1) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasMilestone("CD5New", 1) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        17: {
            requirementDescription() {
                return "42 Turtle Doves"
            },
            effectDescription() {
                return 'x42 CD1 Gain and Autobuy the Sixth CD1 Tree'
            },
            done() { return player[this.layer].points.gte(42) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        18: {
            requirementDescription() {
                return "43 Turtle Doves"
            },
            effectDescription() {
                return 'x42 Pratice Time Gain and Autobuy the Seventh CD1 Tree'
            },
            done() { return player[this.layer].points.gte(43) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        19: {
            requirementDescription() {
                return "44 Turtle Doves"
            },
            effectDescription() {
                return 'x42 CD4 Gain and +5% of CD4/s'
            },
            done() { return player[this.layer].points.gte(44) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        20: {
            requirementDescription() {
                return "45 Turtle Doves"
            },
            effectDescription() {
                return 'x4.2 CD7 Gain'
            },
            done() { return player[this.layer].points.gte(44) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD7New", 42) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        21: {
            requirementDescription() {
                return "55 Turtle Doves"
            },
            effectDescription() {
                return 'Autobuy The seventh CD4 Buyable and it cost Nothing'
            },
            done() { return player[this.layer].points.gte(44) && (hasMilestone("CD8New", 5) || inChallenge("CD10New", 21)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasMilestone("CD8New", 5) || inChallenge("CD10New", 21))) || hasMilestone(this.layer, this.id)},
        },
        22: {
            requirementDescription() {
                return "5000 Turtle Doves"
            },
            effectDescription() {
                return 'x1e500,000 CD1 Gain'
            },
            done() { return player[this.layer].points.gte(5e3) && (hasUpgrade("CD11New", 42)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD11New", 42))) || hasMilestone(this.layer, this.id)},
        },
        23: {
            requirementDescription() {
                return "6000 Turtle Doves"
            },
            effectDescription() {
                return 'x1e500,000 Practice Time Gain'
            },
            done() { return player[this.layer].points.gte(6e3) && (hasUpgrade("CD11New", 42)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD11New", 42))) || hasMilestone(this.layer, this.id)},
        },
        24: {
            requirementDescription() {
                return "6900 Turtle Doves"
            },
            effectDescription() {
                return 'x1e690,000 Practice Time, CD1, CD4, CD7, CD9 Gains'
            },
            done() { return player[this.layer].points.gte(6.9e3) && (hasUpgrade("CD11New", 42)) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && (hasUpgrade("CD11New", 42))) || hasMilestone(this.layer, this.id)},
        },
    },
})

addLayer("CD3New", {
    name: "French hens",
    symbol: "CD3",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#ff0000",
    requires: new Decimal(1e33),
    resource: "Frendch hens",
    baseResource: "CD1",
    baseAmount() {return player['CD1New'].points},
    type: "static",
    exponent: 1,
    base: 100e18,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD1New", 6031)) mult = mult.times(1/7.77)
            
        if(hasUpgrade("CD1New", 7022)) mult = mult.times(upgradeEffect('CD1New', 7022))

        if(hasMilestone("CD2New", 31)) mult = mult.times(100e-24)

        if(hasUpgrade("CD7New", 11)) mult = mult.times(1/10)
        if(hasUpgrade("CD7New", 21)) mult = mult.times(1/4)
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/25)
        if(hasUpgrade("CD11New", 21)) mult = mult.times(1/10)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e27) || player[this.layer].points.gte(1) || inChallenge(this.layer, 11) || inChallenge(this.layer, 21) || inChallenge(this.layer, 22) || inChallenge(this.layer, 31) || inChallenge(this.layer, 32) || inChallenge(this.layer, 33) || inChallenge(this.layer, 41) || inChallenge(this.layer, 42)},
    deactivated() {return inChallenge("CD10New", 11) || inChallenge("CD10New", 21) || inChallenge("CD10New", 31) || inChallenge("CD10New", 32) || inChallenge("CD10New", 33) || inChallenge("CD10New", 41) || inChallenge("CD10New", 42) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD4New", "CD5New", "CD6New", "CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    resetsNothing: true,
    autoPrestige() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    canBuyMax() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(hasMilestone("CD2New", 13) || getBuyableAmount("CD4New", 22).gte(4) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"
        
        if(hasMilestone("CD2New", 13) || getBuyableAmount("CD4New", 21).gte(4) || hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        
        if(hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Third Verse",
            body() { return "You Find French is a cool language. (Sorry for non-French Readers)" },
        },
    },
    tabFormat: {
        "Challenges": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#0000ff", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
                "blank",
            ],
        },
    },
    challenges: {
        11: {
            name: "Hen 1",
            challengeDescription: "^0,5 Temps de pratique et Gains CD1",
            goalDescription: "5,000 heures de pratique",
            rewardDescription: "Débloque un troisième arbre",
            canComplete: function() {return player["PTNew"].points.gte(5e3)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(1) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        21: {
            name: "Hen 2",
            challengeDescription: "Tous les boosts CD2 sont désactivés",
            goalDescription: "1e9 Temps de pratique",
            rewardDescription: "Débloquez plus de jalons CD2",
            canComplete: function() {return player["PTNew"].points.gte(1e9)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(2) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        22: {
            name: "Hen 3",
            challengeDescription: "S'applique aux deux défis",
            goalDescription: "5,000 heures de pratique",
            rewardDescription: "x1,000 Temps de pratique et Gains CD1",
            canComplete: function() {return player["PTNew"].points.gte(5e3)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(3) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        31: {
            name: "Hen 4",
            challengeDescription: "^0,25 Temps de pratique. Cela fait un CD4 sans aucun gain",
            goalDescription: "1e55 Temps de pratique",
            rewardDescription: "Gain de CD4 x1.5",
            canComplete: function() {return player["PTNew"].points.gte(10e54)},
            completionLimit: 1,
            onEnter() {
                layers["CD4New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(4) && getBuyableAmount("CD4New", 31).gte(4)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        32: {
            name: "Hen 5",
            challengeDescription: "^0.25 Le gain de temps de pratique et tous les boosts de CD2 sont désactivés. Ça en fait un CD5 sans aucun gain du tout",
            goalDescription: "1e42 Temps de Pratique",
            rewardDescription: "/1,000 CD2 Exigence et /1.1 Exigence CD5",
            canComplete: function() {return player["PTNew"].points.gte(1e42)},
            completionLimit: 1,
            onEnter() {
                layers["CD5New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(5) && hasMilestone("CD5New", 1)) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        33: {
            name: "Hen 6",
            challengeDescription: "^0.1 Gain de temps de pratique. Cela fait une réinitialisation CD6 sans gain",
            goalDescription: "1e79 temps de pratique",
            rewardDescription: "^1.05 Gain de temps de pratique",
            canComplete: function() {return player["PTNew"].points.gte(10e78)},
            completionLimit: 1,
            onEnter() {
                layers["CD6New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(6) && hasChallenge("CD6New", 22)) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        41: {
            name: "Hen 7",
            challengeDescription: "^0.1 Gain de temps de pratique. Cela fait une réinitialisation CD7 sans gain",
            goalDescription: "1e89 temps de pratique",
            rewardDescription: "^1.05 Gain de CD4",
            canComplete: function() {return player["PTNew"].points.gte(100e87)},
            completionLimit: 1,
            onEnter() {
                layers["CD7New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(7) && hasUpgrade("CD7New", 43)) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        42: {
            name: "Hen 8",
            challengeDescription: "^0.1 Temps de pratique et gains CD1. Cela fait un reset CD8",
            goalDescription: "1e12 temps de pratique",
            rewardDescription: "^1.05 Gain de CD7",
            canComplete: function() {return player["PTNew"].points.gte(1e12)},
            completionLimit: 1,
            onEnter() {
                layers["CD8New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(8) && hasMilestone("CD8New", 6)) || inChallenge("CD10New", 22) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        51: {
            name: "Hen 11",
            challengeDescription: "^0.1 Temps de pratique, CD1, CD4, CD7 et CD9 Gains. Cela fait un reset CD11",
            goalDescription: "e222,222 temps de pratique",
            rewardDescription: "^1.05 Gain de CD11",
            canComplete: function() {return player["PTNew"].points.gte("e222222")},
            completionLimit: 1,
            onEnter() {
                layers["CD11New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(11) && hasUpgrade("CD11New", 42)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
    },
})

addLayer("CD4New", {
    name: "Calling birds",
    symbol: "CD4",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        BrInf: false,
        BuyTotal: new Decimal(0),
    }},
    color: "#7c3800",
    requires: new Decimal(18),
    resource: "Calling birds",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    tooltip() {
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* ' + layers[this.layer].resource 
        return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource
    },
    type: "normal",
    exponent: 2,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(5)
        
        if(hasUpgrade("CD1New", 4041)) mult = mult.times(2)
        if(hasUpgrade("CD1New", 4042)) mult = mult.times(3.14)
        if(hasUpgrade("CD1New", 4043)) mult = mult.times(2.79)
        if(hasUpgrade("CD1New", 4044)) mult = mult.times(1.61)
        if(hasUpgrade("CD1New", 4051)) mult = mult.times(upgradeEffect('CD1New', 4051))
        if(hasUpgrade("CD1New", 4061)) mult = mult.times(upgradeEffect('CD1New', 4061))
            
        if(hasUpgrade("CD1New", 6032)) mult = mult.times(7.77)
        if(hasUpgrade("CD1New", 6041)) mult = mult.times(7.77)
            
        if(hasUpgrade("CD1New", 7031)) mult = mult.times(upgradeEffect('CD1New', 7031))

        if(hasUpgrade("CD1New", 8021)) mult = mult.times(upgradeEffect('CD1New', 8021))
        if(hasUpgrade("CD1New", 8031)) mult = mult.times(1e25)
        if(hasUpgrade("CD1New", 8033)) mult = mult.times(1e100)
        
        if(hasMilestone("CD2New", 15)) mult = mult.times(1.2)
        if(hasMilestone("CD2New", 19)) mult = mult.times(42)
        if(hasMilestone("CD2New", 24)) mult = mult.times("e690e3")

        if(hasChallenge("CD3New", 31)) mult = mult.times(1.5)

        if(getBuyableAmount("CD4New", 31).gte(1)) mult = mult.times(buyableEffect(this.layer, 31))

        if(hasMilestone("CD5New", 4)) mult = mult.times(10)

        if(hasChallenge("CD6New", 31)) mult = mult.times(100)
        if(hasChallenge("CD6New", 41)) mult = mult.times(1e3)

        if(hasUpgrade("CD7New", 11)) mult = mult.times(3)
        if(hasUpgrade("CD7New", 22)) mult = mult.times(1.5)
            
        if(hasUpgrade("CD7New", 1011)) mult = mult.times(1/0.1)
        if(hasUpgrade("CD7New", 1031)) mult = mult.times(2)
            
        if(hasMilestone("CD8New", 0)) mult = mult.times(4)
        if(hasMilestone("CD8New", 1)) mult = mult.times(25)

        if(getBuyableAmount("CD9New", 31).gte(1)) mult = mult.times(buyableEffect("CD9New", 31))
            
        if(hasChallenge("CD10New", 22)) mult = mult.times("e1e3")
        if(hasChallenge("CD10New", 33)) mult = mult.times("e1e3")
        if(hasChallenge("CD10New", 44)) mult = mult.times("e5e3")
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(20)
        if(hasUpgrade("CD11New", 22)) mult = mult.times(15)

        // Exp
        let Exp = new Decimal(1)

        if(hasUpgrade("CD1New", 10031)) Exp = Exp.times(1.1)

        if(hasChallenge("CD3New", 41)) Exp = Exp.times(1.05)
            
        if(inChallenge("CD3New", 51)) Exp = Exp.times(0.1)

        if(hasUpgrade("CD7New", 2021)) Exp = Exp.times(1.5)
        
        if(hasChallenge("CD10New", 42)) Exp = Exp.times(1.05)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)
        
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return new Decimal(0)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e33) || player[this.layer].points.gte(1) || getBuyableAmount(this.layer, 11).add(getBuyableAmount(this.layer, 21)).add(getBuyableAmount(this.layer, 22)).add(getBuyableAmount(this.layer, 31)).gte(1)},
    deactivated() {return inChallenge("CD10New", 11) || inChallenge("CD10New", 21) || inChallenge("CD10New", 22) || inChallenge("CD10New", 32) || inChallenge("CD10New", 33) || inChallenge("CD10New", 42) || inChallenge("CD10New", 43) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    passiveGeneration() {
        let Gen = new Decimal(0)
        
        if(hasMilestone("CD5New", 4)) Gen = Gen.add(0.01)
        if(hasMilestone("CD5New", 5)) Gen = Gen.add(0.04)
        if(hasMilestone("CD2New", 18)) Gen = Gen.add(0.05)
        if(hasMilestone("CD5New", 6)) Gen = Gen.add(0.15)
        if(hasMilestone("CD5New", 7)) Gen = Gen.add(0.75)
        if(hasUpgrade("CD11New", 22)) Gen = Gen.add(1)

        if(Gen.gt(0)) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(getBuyableAmount("CD4New", 21).gte(4) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(getBuyableAmount("CD4New", 22).gte(8) || hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasMilestone("CD5New", 3) || hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        if(hasMilestone("CD5New", 3) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31) || hasUpgrade("CD11New", 32)) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        if(hasUpgrade("CD11New", 31)) CD3Keep["Challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Fourth Verse",
            body() { return "You Get with The Groove of the song." },
        },
    },
    tabFormat: {
        "Buyables": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#ad4e00", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "buyables",
                "blank",
                "blank",
            ],
        },
    },
    buyables: {
        11: {
            title() {return "<h2>Faster Learning I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x4 Practice Time Gain Per level (softcaped at x1,000) at Level 4 Autobuy The First Upgrade Tree at Level 8 Autobut The Second Upgrade Tree</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" Practice Time</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0))) },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        21: {
            title() {return "<h2>Faster Turtles I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/10 CD2's Requirement Per level at Level 4 Keep all Milestones on this Reset at Level 8 CD2 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD2's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { 
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(10).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        22: {
            title() {return "<h2>Faster Hens I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x4 CD1 Gain Per level (softcaped at x1,000) at Level 4 Row 2 Resets Don't Reset Upgrades at Level 8 Keep all Challenges on this Reset</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD1 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1)) },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        31: {
            title() {return "<h2>More Birds I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).add(8) },
            display() { return "<h3>x4 CD4 Gain Per level (caped at x1,000) at Level 4 Unlock a fourth Tree and More CD2 Milestones and Unlock a fourth Challenge</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD4 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal.min(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)), new Decimal(1e3))
            },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        32: {
            title() {return "<h2>Purer Gold I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(1e6) },
            display() { return "<h3>/1.01 CD5's Requirement Per level at Level 4 CD5 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD5's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { 
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(1.01).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasMilestone("CD5New", 3)}
        },
        33: {
            title() {return "<h2>Faster Eggs I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(1e9) },
            display() { return "<h3>/1.01 CD6's Requirement Per level at Level 4 CD6 Resets Nothing</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD6's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(1.01).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(!(hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasChallenge("CD6New", 31)}
        },
        41: {
            title() {return "<h2>More Swans I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(1e15) },
            display() { return "<h3>x4 CD7 Gain Per level (softcaped at x1,000) at Level 4 Autobuy and Maxbuy All non-static layers before CD7</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD7 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0)))
            },
            buy() {
                if(!hasMilestone("CD2New", 21) || hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return (hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11))}
        },
        42: {
            title() {return "<h2>Cheaper Maids I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times(10e21) },
            display() { return "<h3>/1.1 CD8's Requirement Per level at Level 4 Keep Upgrades on CD8 Reset</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD8's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(1.1).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(!hasMilestone("CD8New", 20) || hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasMilestone("CD8New", 7)}
        },
        43: {
            title() {return "<h2>More Ladies II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times("e1733") },
            display() { return "<h3>x4 CD9 Gain Per level (softcaped at x1,000) at Level 4 +4% CD9/s</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD9 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0)))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasMilestone("CD8New", 20)}
        },
        44: {
            title() {return "<h2>Prayed Lords I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times("e10e3") },
            display() { return "<h3>x3.14 CD1, CD4, CD7 and CD9 Gains Per Level (softcaped at x1,000)</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD1, CD4, CD7 and CD9 Gains</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(3.14).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(3.14).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0)))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasChallenge("CD10New", 31)}
        },
        51: {
            title() {return "<h2>More Pipers I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(2.25).pow(x.times(2))).times("e1e6") },
            display() { return "<h3>x4 CD11 Gain Per Level (softcaped at x1,000)</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD11 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                if(inChallenge("CD6New", 31) || inChallenge("CD6New", 41) || inChallenge("CD6New", 42) || inChallenge("CD6New", 51)) return new Decimal(1)
                return new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(new Decimal.min(new Decimal.max(new Decimal(4).pow(getBuyableAmount(this.layer, this.id)).add(-1000), new Decimal(0)).pow(0.5).times(-1), new Decimal(0)))
            },
            buy() {
                if(!hasMilestone("CD8New", 21)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasMilestone("CD8New", 21) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
            unlocked() {return hasUpgrade("CD11New", 43)}
        },
    },
    automate() {
        if(player[this.layer].points.gt(1.79e308) && !player[this.layer].BrInf) player[this.layer].points = new Decimal(1.79e308)
        if((hasUpgrade("CD7New", 44) || inChallenge("CD10New", 11) || hasUpgrade("CD11New", 32))) {
            for (let index = 0; index < 34; index++) {
                if(layers[this.layer].buyables[index]) {
                    if(layers[this.layer].buyables[index].canAfford()) {
                        layers[this.layer].buyables[index].buy()
                    }
                }
            }
        }
        if(hasMilestone("CD2New", 21) || hasUpgrade("CD11New", 32)) {
            if(layers[this.layer].buyables[41].canAfford()) {
                layers[this.layer].buyables[41].buy()
            }
        }
        if(hasMilestone("CD8New", 20) || hasUpgrade("CD11New", 32)) {
            if(layers[this.layer].buyables[42].canAfford()) {
                layers[this.layer].buyables[42].buy()
            }
        }
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) {
            if(layers[this.layer].buyables[43].canAfford()) {
                layers[this.layer].buyables[43].buy()
            }
            if(layers[this.layer].buyables[44].canAfford()) {
                layers[this.layer].buyables[44].buy()
            }
        }
        if(hasMilestone("CD8New", 21)) {
            if(layers[this.layer].buyables[51].canAfford()) {
                layers[this.layer].buyables[51].buy()
            }
        }
    },
})

addLayer("CD5New", {
    name: "Golden rings",
    symbol: "CD5",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#f0d22b",
    requires: new Decimal(27),
    resource: "Golden rings",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    type: "static",
    exponent: 1,
    base: 1.075,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD1New", 6033)) mult = mult.times(1/7.77)
            
        if(hasUpgrade("CD1New", 7032)) mult = mult.times(upgradeEffect('CD1New', 7032))

        if(hasChallenge("CD3New", 32)) mult = mult.times(1/1.1)
            
        if(getBuyableAmount("CD4New", 32).gte(1)) mult = mult.times(buyableEffect("CD4New", 32))

        if(hasUpgrade("CD7New", 11)) mult = mult.times(1/1.1)

        if(getBuyableAmount("CD9New", 32).gte(1)) mult = mult.times(buyableEffect("CD9New", 32))
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/1.25)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e75) || player[this.layer].points.gte(1)},
    deactivated() {return inChallenge("CD10New", 11) || inChallenge("CD10New", 21) || inChallenge("CD10New", 22) || inChallenge("CD10New", 31) || inChallenge("CD10New", 33) || inChallenge("CD10New", 41) || inChallenge("CD10New", 43) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    resetsNothing: true,
    autoPrestige() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    canBuyMax() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(hasMilestone(this.layer, 1) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(hasMilestone(this.layer, 1) || hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(getBuyableAmount("CD4New", 32).gte(4) || hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        if(getBuyableAmount("CD4New", 32).gte(4) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        if(hasUpgrade("CD11New", 31)) CD3Keep["Challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Fifth Verse",
            body() { return "You Get Caught Off Gard with this Verse." },
        },
    },
    tabFormat: {
        "Milestones": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#f0d22b", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
            ],
        },
    },
    milestones: {
        0: {
            requirementDescription() {
                return "1 Gold Ring"
            },
            effectDescription() {
                return '+20% CD1/s, Autobuy the Third Tree, and Unlock the Fifth Tree'
            },
            done() { return player[this.layer].points.gte(1) },
        },
        1: {
            requirementDescription() {
                return "2 Gold Rings"
            },
            effectDescription() {
                return 'Maxbuy CD2, /1,000 CD2 Requirement, Unlock 1 More CD2 Milestone'
            },
            done() { return player[this.layer].points.gte(2) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        2: {
            requirementDescription() {
                return "3 Gold Rings"
            },
            effectDescription() {
                return 'Keep All Challenges On this Reset, Keep All Milestones on this Reset, and Unlock a Fifth Challenge'
            },
            done() { return player[this.layer].points.gte(3) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        3: {
            requirementDescription() {
                return "4 Gold Rings"
            },
            effectDescription() {
                return 'x3 CD4 Gain, CD4 Resets Nothing, Unlock another Buyable'
            },
            done() { return player[this.layer].points.gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        4: {
            requirementDescription() {
                return "5 Gold Rings"
            },
            effectDescription() {
                return '+25% CD1/s, Autobuy The Fifth Upgrade Tree, x10 CD1 Gain, x10 CD4 Gain, and +1% CD4/s'
            },
            done() { return player[this.layer].points.gte(5) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        5: {
            requirementDescription() {
                return "6 Gold Rings"
            },
            effectDescription() {
                return '+50% CD1/s and +4% CD4/s'
            },
            done() { return player[this.layer].points.gte(6) && hasChallenge("CD6New", 32) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasChallenge("CD6New", 32)) || hasMilestone(this.layer, this.id)},
        },
        6: {
            requirementDescription() {
                return "7 Gold Rings"
            },
            effectDescription() {
                return '+15% CD4/s'
            },
            done() { return player[this.layer].points.gte(7) && hasUpgrade("CD7New", 51) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasUpgrade("CD7New", 51)) || hasMilestone(this.layer, this.id)},
        },
        7: {
            requirementDescription() {
                return "8 Gold Rings"
            },
            effectDescription() {
                return '+20% CD7/s and +75% CD4/s'
            },
            done() { return player[this.layer].points.gte(8) && hasMilestone("CD8New", 7) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasMilestone("CD8New", 7)) || hasMilestone(this.layer, this.id)},
        },
        10: {
            requirementDescription() {
                return "11 Gold Rings"
            },
            effectDescription() {
                return '^1.5 Practice Time Gain'
            },
            done() { return player[this.layer].points.gte(11) && hasUpgrade("CD11New", 43) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasUpgrade("CD11New", 43)) || hasMilestone(this.layer, this.id)},
        },
    },
})

addLayer("CD6New", {
    name: "Geese a-laying",
    symbol: "CD6",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#dadada",
    requires: new Decimal(33),
    resource: "Geese a-laying",
    baseResource: "CD2",
    baseAmount() {return player['CD2New'].points},
    type: "static",
    exponent: 1,
    base: 1.025,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD1New", 6042)) mult = mult.times(1/7.77)
            
        if(hasUpgrade("CD1New", 7033)) mult = mult.times(upgradeEffect('CD1New', 7033))
            
        if(getBuyableAmount("CD4New", 33).gte(1)) mult = mult.times(buyableEffect("CD4New", 33))

        if(hasUpgrade("CD7New", 11)) mult = mult.times(1/1.1)

        if(getBuyableAmount("CD9New", 33).gte(1)) mult = mult.times(buyableEffect("CD9New", 33))
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/1.25)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e100) || player[this.layer].points.gte(1) || inChallenge(this.layer, 41) || inChallenge(this.layer, 42)},
    deactivated() {return inChallenge("CD10New", 11) || inChallenge("CD10New", 21) || inChallenge("CD10New", 22) || inChallenge("CD10New", 31) || inChallenge("CD10New", 32) || inChallenge("CD10New", 41) || inChallenge("CD10New", 42) || inChallenge("CD10New", 43) || inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD7New", "CD8New", "CD9New", "CD10New", "CD11New"],
    resetsNothing: true,
    autoPrestige() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    canBuyMax() {return getBuyableAmount("CD4New", 41).gte(4) || hasUpgrade("CD11New", 21)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]
        
        if(hasChallenge(this.layer, 21) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"

        if(hasChallenge(this.layer, 22) || hasUpgrade("CD7New", 31) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(getBuyableAmount("CD4New", 33).gte(4) || hasUpgrade("CD7New", 33) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        if(getBuyableAmount("CD4New", 33).gte(4) || hasUpgrade("CD7New", 32) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        if(hasUpgrade("CD11New", 31)) CD3Keep["Challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Sixth Verse",
            body() { return "You Get Back in with the song." },
        },
    },
    tabFormat: {
        "Challenges": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
                "blank",
            ],
        },
    },
    challenges: {
        11: {
            name: "Egg 1",
            challengeDescription: "^0.5 Practice Time Gain",
            goalDescription: "1e45 Practice Time",
            rewardDescription: "Unlock a Sixth Tree and x1,000 CD1 Gain",
            canComplete: function() {return player["PTNew"].points.gte(1e45)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(1) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        21: {
            name: "Egg 2",
            challengeDescription: "^0.5 Practice Time Gain and All CD2 Boosts Don't Work",
            goalDescription: "1e18 Practice Time",
            rewardDescription: "Keep Milestones On this Reset and -0.025 CD2 Exponent",
            canComplete: function() {return player["PTNew"].points.gte(1e18)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(2) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        22: {
            name: "Egg 3",
            challengeDescription: "Apply First 3 CD3 Challenges",
            goalDescription: "1e9 Practice Time",
            rewardDescription: "Unlock a Sixth CD3 Challenge and Keep All challenges on this Reset",
            canComplete: function() {return player["PTNew"].points.gte(1e9)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(3) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        31: {
            name: "Egg 4",
            challengeDescription: "^0.5 Practice Time Gain, All CD2 Boosts Don't Work, and All CD4 Buyables' Effects are x1",
            goalDescription: "1e30 Practice Time",
            rewardDescription: "Unlock a Sixth Buyable and x100 CD4 Gain",
            canComplete: function() {return player["PTNew"].points.gte(1e30)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(4) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        32: {
            name: "Egg 5",
            challengeDescription: "^0.5 Practice Time Gain, All CD2 Boosts Don't Work, Apply First 3 CD3 Challenges, and Don't Autogain CD1",
            goalDescription: "5,000,000 Practice Time",
            rewardDescription: "Unlock 1 More CD5 Milestone",
            canComplete: function() {return player["PTNew"].points.gte(5e6)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(5) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        33: {
            name: "Egg 6",
            challengeDescription: "Apply All CD6 Challenge Effects",
            goalDescription: "100 Practice Time",
            rewardDescription: "x1,000 Practice Time and CD1 Gains",
            canComplete: function() {return player["PTNew"].points.gte(100)},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(6) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        41: {
            name: "Egg 7",
            challengeDescription: "^0.5 Practice Time Gain, All CD2 Boosts Don't Work, All CD4 Buyables' Effects are x1, and ^0.5 CD1 Gain. This does a CD7 Reset",
            goalDescription: "1e9 Practice Time",
            rewardDescription: "x1,000 Practice Time, CD1, and CD4 Gain",
            canComplete: function() {return player["PTNew"].points.gte(1e9)},
            completionLimit: 1,
            onEnter() {
                layers["CD7New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(7) && hasUpgrade("CD7New", 61)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        42: {
            name: "Egg 8",
            challengeDescription: "^0.5 Practice Time Gain, All CD2 Boosts Don't Work, All CD4 Buyables' Effects are x1, Apply First 3 CD3 Challenges, and Don't Autogain CD1 and ^0.75 CD1 Gain. This does a CD8 Reset",
            goalDescription: "3.33e12 Practice Time",
            rewardDescription: "x1,000 Practice Time, CD1, and CD4 Gain",
            canComplete: function() {return player["PTNew"].points.gte(3.33e12)},
            completionLimit: 1,
            onEnter() {
                layers["CD8New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(8) && hasMilestone("CD8New", 6)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        51: {
            name: "Egg 11",
            challengeDescription: "^0.0625 Practice Time Gain, All CD2 Boosts Don't Work, All CD4 Buyables' Effects are x1, ^0.5 CD1 Gain, Apply First 3 CD3 Challenges, Don't Autogain CD1 and ^0.75 CD1 Gain, and Applies All CD6 Challenges. This does a CD11 Reset",
            goalDescription: "1e500 Practice Time",
            rewardDescription: "x1e10 CD11 Gain",
            canComplete: function() {return player["PTNew"].points.gte("e500")},
            completionLimit: 1,
            onEnter() {
                layers["CD11New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(11) && hasUpgrade("CD11New", 42)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
    },
})

addLayer("CD7New", {
    name: "Swans a-swimming",
    symbol: "CD7",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        BrInf: false,
    }},
    color: "#dadada",
    requires: new Decimal(2e10),
    resource: "Swans a-swimming",
    baseResource: "CD4",
    baseAmount() {return player['CD4New'].points},
    tooltip() {
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* ' + layers[this.layer].resource 
        return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource
    },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
        
        if(hasUpgrade("CD1New", 6044)) mult = mult.times(7.77)
            
        if(hasUpgrade("CD1New", 7041)) mult = mult.times(upgradeEffect('CD1New', 7041))

        if(hasUpgrade("CD1New", 8022)) mult = mult.times(upgradeEffect('CD1New', 8022))

        if(hasMilestone("CD2New", 20)) mult = mult.times(4.2)
        if(hasMilestone("CD2New", 24)) mult = mult.times("e690e3")
            
        if(getBuyableAmount("CD4New", 41).gte(1)) mult = mult.times(buyableEffect("CD4New", 41))
            
        if(hasUpgrade("CD7New", 1022)) mult = mult.times(1/0.2)
        if(hasUpgrade("CD7New", 1031)) mult = mult.times(2)

        if(getBuyableAmount("CD9New", 41).gte(1)) mult = mult.times(buyableEffect("CD9New", 41))
            
        if(hasChallenge("CD10New", 44)) mult = mult.times("e5e3")
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(5)

        // Exp
        let Exp = new Decimal(1)

        if(hasUpgrade("CD1New", 7051)) Exp = Exp.times(1.01)

        if(hasUpgrade("CD1New", 10031)) Exp = Exp.times(1.1)

        if(hasChallenge('CD3New', 42)) Exp = Exp.times(1.05)

        if(hasUpgrade("CD7New", 2022)) Exp = Exp.times(1.5)
        
        if(hasChallenge("CD10New", 42)) Exp = Exp.times(1.05)
            
        if(inChallenge("CD3New", 51)) Exp = Exp.times(0.1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)
        
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return new Decimal(0)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e125) || player[this.layer].points.gte(1) || player[this.layer].upgrades.length > 0},
    deactivated() {return inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD11New"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasMilestone("CD8New", 5)) Gen = Gen.add(0.05)
        if(hasMilestone("CD5New", 7)) Gen = Gen.add(0.20)
        if(hasChallenge("CD10New", 32)) Gen = Gen.add(0.75)
        if(hasUpgrade("CD11New", 22)) Gen = Gen.add(1)

        if(Gen.gt(0)) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["BrInf"]
        
        if(hasUpgrade(this.layer, 32) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasMilestone("CD8New", 3) || hasUpgrade("CD11New", 32)) masterKeep["buyables"] = "buyables"
        
        if(hasMilestone("CD8New", 4) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"
        
        if(hasMilestone("CD8New", 5) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(hasMilestone("CD8New", 5) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}
        
        if(hasChallenge('CD10New', 21)) CD2Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}
        
        if(hasChallenge('CD10New', 22) || hasUpgrade("CD11New", 31)) CD3Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD4Keep = {}

        for (thing in masterKeep) {
			CD4Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD5Keep = {}
        
        if(hasUpgrade(this.layer, 31)) CD5Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD5Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD6Keep = {}
        
        if(hasUpgrade(this.layer, 31) || hasUpgrade("CD11New", 31)) CD6Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD6Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('CD4New', CD4Keep)
        layerDataReset('CD5New', CD5Keep)
        layerDataReset('CD6New', CD6Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Seventh Verse",
            body() { return "Another one that Cause you Off guard." },
        },
        2: {
            title: "Your Eighth Verse",
            body() { return "This Feels like Deja vu." },
        },
        3: {
            title: "Your Eleventh Verse",
            body() { return "One more Verse Left To Go." },
        },
    },
    tabFormat: {
        "Upgrade Tree": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource 
                },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 11}, 2: {1: 21, 2: 22}, 3: {1: 31, 2: 32, 3: 33}, 4: {1: 41, 2: 42, 3: 43, 4: 44}, 5: {1: 51}, 6: {1: 61}}],
                "blank",
                "blank",
            ],
        },
        "Second Upgrade Tree": {
            content: [
                ["infobox", 2],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 1011}, 2: {1: 1021, 2: 1022}, 3: {1: 1031, 2: 1032, 3: 1033}, 4: {1: 1041}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasMilestone("CD8New", 8)}
        },
        "Third Upgrade Tree": {
            content: [
                ["infobox", 3],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                ["display-text",
                function() { return 'Every Upgrade Requires the one Before.' },
                { "color": "#ededed", "font-size": "16px" }],
                ["upgrade-tree", {1: {1: 2011}, 2: {1: 2021, 2: 2022}, 3: {1: 2031}}],
                "blank",
                "blank",
            ],
            unlocked() {return hasUpgrade("CD11New", 44)}
        },
    },
    upgrades: {
        11: {
            title: "Mega Boost I #1",
            description() {
                return "x10 Pratice Time and CD1 Gains, x3 CD4 Gain, /10 CD2's, CD3's Requirements, and /1.1 CD5's and CD6's Requirements"
            },
            cost: new Decimal(1),
            branches: [21],
        },
        21: {
            title: "Mega Boost II #2",
            description() {
                if(hasUpgrade(this.layer, 11)) return "x4 Pratice Time and CD1 Gains /4 CD2's, CD3's Requirements, Autobuy the first 5 CD1 Upgrade Trees, and Autobuy and Maxbuy CD2"
                return "Locked"
            },
            cost: new Decimal(3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [22],
        },
        22: {
            title: "Mega Boost III #3",
            description() {
                if(hasUpgrade(this.layer, 21)) return "x1.5 CD4 Gain, x1.33 Practice Time"
                return "Locked"
            },
            cost: new Decimal(3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [31],
        },
        31: {
            title() {
                if(hasUpgrade(this.layer, 11)) return "Keeper I #4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 22)) return "Keep CD6 Challenges and CD5 Milestones on this reset, and Keep All Challenges on All resets Below this Reset"
                return "Locked"
            },
            cost: new Decimal(3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [32],
        },
        32: {
            title() {
                if(hasUpgrade(this.layer, 21)) return "Keeper II #5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 31)) return "Keep All Milestones and Upgrades On All resets Below and Keep All Challenges on this Reset"
                return "Locked"
            },
            cost: new Decimal(3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [33],
        },
        33: {
            title() {
                if(hasUpgrade(this.layer, 22)) return "Keeper III #6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 32)) return "All Resets Below Reset Nothing"
                return "Locked"
            },
            cost: new Decimal(3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [41],
        },
        41: {
            title() {
                if(hasUpgrade(this.layer, 31)) return "Expansion I #7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 33)) return "Unlock Another CD1 Upgrade Tree"
                return "Locked"
            },
            cost: new Decimal(4),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [42],
        },
        42: {
            title() {
                if(hasUpgrade(this.layer, 32)) return "Expansion II #8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 41)) return "Unlock More CD2 Milestones and -0.025 CD2 Exponent"
                return "Locked"
            },
            cost: new Decimal(250),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [43],
        },
        43: {
            title() {
                if(hasUpgrade(this.layer, 33)) return "Expansion III #9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 42)) return "Unlock a Seventh CD3 Challenge"
                return "Locked"
            },
            cost: new Decimal(10e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [44],
        },
        44: {
            title() {
                if(hasUpgrade(this.layer, 41)) return "Expansion IV #10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 43)) return "Automate All Buyables, All Buyables Cost Nothing, and Unlock another Buyable"
                return "Locked"
            },
            cost: new Decimal(25e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [51],
        },
        51: {
            title() {
                if(hasUpgrade(this.layer, 42)) return "Expansion V #11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 44)) return "Unlock another CD5 Milestone"
                return "Locked"
            },
            cost: new Decimal(1e6),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        61: {
            title() {
                if(hasUpgrade(this.layer, 43)) return "Expansion VI #12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 51)) return "Unlock another CD6 Challenge"
                return "Locked"
            },
            cost: new Decimal(25e6),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        1011: {
            title: "anti Non-Booster I #A1",
            description() {
                return "/0.1 CD4 Gain"
            },
            cost: new Decimal(500e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1021],
        },
        1021: {
            title: "anti Non-Booster II #A2",
            description() {
                if(hasUpgrade(this.layer, 1011)) return "/0.01 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(500e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1022],
        },
        1022: {
            title: "anti Non-Booster III #A3",
            description() {
                if(hasUpgrade(this.layer, 1021)) return "/0.2 CD7 Gain"
                return "Locked"
            },
            cost: new Decimal(500e18),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1031],
        },
        1031: {
            title() {
                if(hasUpgrade(this.layer, 1011)) return "Finite Boost I #A4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1022)) return "x2 CD1, CD4, and CD7 Gains"
                return "Locked"
            },
            cost: new Decimal(2.5e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1032],
        },
        1032: {
            title() {
                if(hasUpgrade(this.layer, 1021)) return "Finite Boost II #A5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1031)) return "x10 CD1 Gain"
                return "Locked"
            },
            cost: new Decimal(10e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1033],
        },
        1033: {
            title() {
                if(hasUpgrade(this.layer, 1022)) return "Finite Boost III #6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1032)) return "^1.05 Practice Time Gain"
                return "Locked"
            },
            cost: new Decimal(25e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1041],
        },
        1041: {
            title() {
                if(hasUpgrade(this.layer, 1031)) return "Infinite Booster I #A7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 1033)) return "^2 Upgrade CD1 #A9's, #A10's, #A22's, #A23's, #E2's, and #E3's Boosts and x1,000 Practice Time"
                return "Locked"
            },
            cost: new Decimal(25e21),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasMilestone("CD8New", 8)},
            branches: [1041],
        },
        2011: {
            title: "Exponent Madness I #B1",
            description() {
                return "^1.5 CD1 Gain"
            },
            cost: new Decimal("e1.5e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 44)},
            branches: [2021],
        },
        2021: {
            title: "Exponent Madness II #B2",
            description() {
                if(hasUpgrade(this.layer, 2011)) return "^1.5 CD4 Gain"
                return "Locked"
            },
            cost: new Decimal("e1.6e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 44)},
            branches: [2022],
        },
        2022: {
            title: "Exponent Madness III #B3",
            description() {
                if(hasUpgrade(this.layer, 2021)) return "^1.5 CD7 Gain"
                return "Locked"
            },
            cost: new Decimal("e1.9e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 44)},
            branches: [2031],
        },
        2031: {
            title() {
                if(hasUpgrade(this.layer, 2011)) return "Exponent Madness IV #B4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 2022)) return "^1.5 CD9 Gain"
                return "Locked"
            },
            cost: new Decimal("e2.6e6"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked" && hasUpgrade("CD11New", 44)},
            branches: [2031],
        },
    },
    automate() {
        if(player[this.layer].points.gt(1.79e308) && !player[this.layer].BrInf) player[this.layer].points = new Decimal(1.79e308)
    },
})

addLayer("CD8New", {
    name: "maids a-milking",
    symbol: "CD8",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#dadada",
    requires: new Decimal(5e19),
    resource: "maids a-milking",
    baseResource: "CD4",
    baseAmount() {return player['CD4New'].points},
    type: "static",
    exponent: 1,
    base: 10,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD1New", 7042)) mult = mult.times(upgradeEffect('CD1New', 7042))
        if(hasUpgrade("CD1New", 7061)) mult = mult.times(1/10)

        if(hasChallenge('CD3New', 42)) mult = mult.times(1/5)
            
        if(getBuyableAmount("CD4New", 42).gte(1)) mult = mult.times(buyableEffect("CD4New", 42))

        if(getBuyableAmount("CD9New", 42).gte(1)) mult = mult.times(buyableEffect("CD9New", 42))
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/1.1)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e185) || player[this.layer].points.gte(1)},
    deactivated() {return inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD11New"],
    resetsNothing: true,
    autoPrestige() {return getBuyableAmount("CD9New", 43).gte(4)},
    canBuyMax() {return hasMilestone(this.layer, 15)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]
        
        if(hasMilestone(this.layer, 2) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        
        if(hasMilestone(this.layer, 3) || hasUpgrade("CD11New", 32)) masterKeep["buyables"] = "buyables"
        
        if(hasMilestone(this.layer, 6) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"
        
        if(hasMilestone(this.layer, 11) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"
        
        if(getBuyableAmount("CD4New", 42).gte(4) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}
        
        if(hasChallenge('CD10New', 21)) CD2Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}
        
        if(hasChallenge('CD10New', 22) || hasUpgrade("CD11New", 31)) CD3Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD4Keep = {}

        for (thing in masterKeep) {
			CD4Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD5Keep = {}

        for (thing in masterKeep) {
			CD5Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD6Keep = {}
        
        if(hasMilestone(this.layer, 1) || hasUpgrade("CD11New", 31)) CD6Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD6Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('CD4New', CD4Keep)
        layerDataReset('CD5New', CD5Keep)
        layerDataReset('CD6New', CD6Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Eighth Verse",
            body() { return "You Are Doing Well with your Verses." },
        },
    },
    tabFormat: {
        "Milestones": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
            ],
        },
    },
    milestones: {
        0: {
            requirementDescription() {
                return "1 Maid"
            },
            effectDescription() {
                return 'x4 Practice Time, CD1, and CD4 gains'
            },
            done() { return player[this.layer].points.gte(1) },
        },
        1: {
            requirementDescription() {
                return "2 Maids"
            },
            effectDescription() {
                return 'Keep CD6 Challenges on this Reset and x25 CD4 Gain'
            },
            done() { return player[this.layer].points.gte(2) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        2: {
            requirementDescription() {
                return "3 Maids"
            },
            effectDescription() {
                return 'Keep All Milestones on this Reset and unlock a eighth CD1 Tree'
            },
            done() { return player[this.layer].points.gte(3) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        3: {
            requirementDescription() {
                return "4 Maids"
            },
            effectDescription() {
                return 'Keep All Buyables on this Reset and CD7 Reset'
            },
            done() { return player[this.layer].points.gte(4) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        4: {
            requirementDescription() {
                return "5 Maids"
            },
            effectDescription() {
                return 'Keep All Upgrades on CD7 Reset and x1,000 Pratice Time and CD1 Gains'
            },
            done() { return player[this.layer].points.gte(5) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        5: {
            requirementDescription() {
                return "6 Maids"
            },
            effectDescription() {
                return 'CD7 Resets Nothing, +5% CD7/s, and Unlock 1 More CD2 Milestone'
            },
            done() { return player[this.layer].points.gte(6) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        6: {
            requirementDescription() {
                return "7 Maids"
            },
            effectDescription() {
                return 'Unlock another CD3 and CD6 Challenge and Keep all Challenges on this Reset'
            },
            done() { return player[this.layer].points.gte(7) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        7: {
            requirementDescription() {
                return "8 Maids"
            },
            effectDescription() {
                return 'Unlock another Buyable and CD5 Milestone'
            },
            done() { return player[this.layer].points.gte(8) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        8: {
            requirementDescription() {
                return "9 Maids"
            },
            effectDescription() {
                return 'Unlock the Second CD7 Tree'
            },
            done() { return player[this.layer].points.gte(9) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        9: {
            requirementDescription() {
                return "10 Maids"
            },
            effectDescription() {
                return 'Break Infinity on CD1'
            },
            onComplete() {
                player["CD1New"].BrInf = true
            },
            done() { return player[this.layer].points.gte(10) },
            unlocked() {return hasMilestone(this.layer, this.id - 1) || hasMilestone(this.layer, this.id)},
        },
        10: {
            requirementDescription() {
                return "11 Maids"
            },
            effectDescription() {
                return 'Unlock The Ninth CD1 Tree'
            },
            done() { return player[this.layer].points.gte(11) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        11: {
            requirementDescription() {
                return "12 Maids"
            },
            effectDescription() {
                return 'This Layer Resets Nothing'
            },
            done() { return player[this.layer].points.gte(12) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        12: {
            requirementDescription() {
                return "13 Maids"
            },
            effectDescription() {
                return 'Keep CD6 Challenges on CD9 Resets'
            },
            done() { return player[this.layer].points.gte(13) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        13: {
            requirementDescription() {
                return "14 Maids"
            },
            effectDescription() {
                return 'Keep All Challenges on CD9 Resets'
            },
            done() { return player[this.layer].points.gte(14) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        14: {
            requirementDescription() {
                return "27 Maids"
            },
            effectDescription() {
                return 'Break Infinity on Practice Time'
            },
            onComplete() {
                player["PTNew"].BrInf = true
            },
            done() { return player[this.layer].points.gte(27) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        15: {
            requirementDescription() {
                return "100 Maids"
            },
            effectDescription() {
                return 'Buymax This layer'
            },
            done() { return player[this.layer].points.gte(100) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        16: {
            requirementDescription() {
                return "392 Maids"
            },
            effectDescription() {
                return 'Break Infinity for Both CD4 and CD7'
            },
            onComplete() {
                player["CD4New"].BrInf = true
                player["CD7New"].BrInf = true
            },
            done() { return player[this.layer].points.gte(392) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        17: {
            requirementDescription() {
                return "1,000 Maids"
            },
            effectDescription() {
                return 'Autobuy all CD9 Buyables and +1% of CD9/s'
            },
            done() { return player[this.layer].points.gte(1e3) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        18: {
            requirementDescription() {
                return "1,500 Maids"
            },
            effectDescription() {
                return "-0.025 CD2's Exponent"
            },
            done() { return player[this.layer].points.gte(1.5e3) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        19: {
            requirementDescription() {
                return "1,934 Maids"
            },
            effectDescription() {
                return "x1e10 CD1 Gain"
            },
            done() { return player[this.layer].points.gte(1934) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        20: {
            requirementDescription() {
                return "2,000 Maids"
            },
            effectDescription() {
                return "Autoreset for CD8, Autobuy The Next CD4 Buyable and it costs nothing, and Unlock another CD4 Buyable"
            },
            done() { return player[this.layer].points.gte(2e3) && player["PTNew"].points.gte(1e249) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && player["PTNew"].points.gte(1e249)) || hasMilestone(this.layer, this.id)},
        },
        21: {
            requirementDescription() {
                return "1,000,000 Maids"
            },
            effectDescription() {
                return "Autobuy the Eleventh CD1 Tree, The New CD4 Buyable and it Costs Nothing and Maxbuy The New CD4 Buyable Upto 250"
            },
            done() { return player[this.layer].points.gte(1e6) && hasUpgrade("CD11New", 44) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasUpgrade("CD11New", 44)) || hasMilestone(this.layer, this.id)},
        },
        22: {
            requirementDescription() {
                return "1,750,000 Maids"
            },
            effectDescription() {
                return "CD11 Resets Nothing"
            },
            done() { return player[this.layer].points.gte(1.75e6) && hasUpgrade("CD11New", 44) },
            unlocked() {return (hasMilestone(this.layer, this.id - 1) && hasUpgrade("CD11New", 44)) || hasMilestone(this.layer, this.id)},
        },
    },
})

addLayer("CD9New", {
    name: "ladies dancing",
    symbol: "CD9",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
        BrInf: false,
        BuyTotal: new Decimal(0),
    }},
    color: "#ff83e4",
    requires: new Decimal(1e26),
    resource: "ladies dancing",
    baseResource: "CD4",
    baseAmount() {return player['CD4New'].points},
    tooltip() {
        if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* ' + layers[this.layer].resource 
        return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource
    },
    type: "normal",
    exponent: 0.5,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)

        if(hasMilestone("CD2New", 24)) mult = mult.times("e690e3")
            
        if(getBuyableAmount("CD4New", 43).gte(1)) mult = mult.times(buyableEffect("CD4New", 43))

        if(getBuyableAmount("CD9New", 43).gte(1)) mult = mult.times(buyableEffect("CD9New", 43))
            
        if(hasChallenge("CD10New", 44)) mult = mult.times("e5e3")
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(5)

        // Exp
        let Exp = new Decimal(1)

        if(hasUpgrade("CD7New", 2031)) Exp = Exp.times(1.5)
        
        if(hasChallenge("CD10New", 42)) Exp = Exp.times(1.05)
            
        if(inChallenge("CD3New", 51)) Exp = Exp.times(0.1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte(1e248) || player[this.layer].points.gte(1) || getBuyableAmount(this.layer, 11).gte(1) || getBuyableAmount(this.layer, 21).gte(1) || getBuyableAmount(this.layer, 22).gte(1) || getBuyableAmount(this.layer, 31).gte(1) || getBuyableAmount(this.layer, 32).gte(1) || getBuyableAmount(this.layer, 33).gte(1) || getBuyableAmount(this.layer, 41).gte(1) || getBuyableAmount(this.layer, 42).gte(1) || getBuyableAmount(this.layer, 43).gte(1)},
    deactivated() {return inChallenge("CD10New", 44) || inChallenge("CD10New", 51)},
    branches: ["CD11New"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasMilestone("CD8New", 17)) Gen = Gen.add(0.01)
        if(getBuyableAmount("CD4New", 43).gte(4)) Gen = Gen.add(0.04)
        if(hasChallenge("CD10New", 32)) Gen = Gen.add(0.20)
        if(hasUpgrade("CD11New", 22)) Gen = Gen.add(1)

        if(Gen.gt(0)) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["BrInf"]
        
        if(hasMilestone("CD8New", 13) || hasUpgrade("CD11New", 32)) masterKeep["challenges"] = "challenges"

        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["buyables"] = "buyables"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}
        
        if(hasChallenge('CD10New', 21)) CD2Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}
        
        if(hasChallenge('CD10New', 22) || hasUpgrade("CD11New", 31)) CD3Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD4Keep = {}

        for (thing in masterKeep) {
			CD4Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD5Keep = {}

        for (thing in masterKeep) {
			CD5Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD6Keep = {}
        
        if(hasMilestone("CD8New", 12) || hasUpgrade("CD11New", 31)) CD6Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD6Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('CD4New', CD4Keep)
        layerDataReset('CD5New', CD5Keep)
        layerDataReset('CD6New', CD6Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Ninth Verse",
            body() { return "You Are Great at this." },
        },
    },
    tabFormat: {
        "Buyables": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { 
                    if(player[this.layer].points.gte(1.79e308) && !player[this.layer].BrInf) return 'You have Infinite* (*More Then 2^1024) ' + layers[this.layer].resource 
                    return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#ff83e4", "font-size": "24px" }],
                ["display-text",
                function() { return 'Unlock More CD8 Content' },
                { "color": "#ff83e4", "font-size": "24px" }],
                ["display-text",
                function() { return '(to Replace the Unlocking content here)' },
                { "color": "#ff83e4", "font-size": "16px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "buyables",
                "blank",
                "blank",
            ],
        },
    },
    buyables: {
        11: {
            title() {return "<h2>Faster Learning II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x10 Practice Time Gain Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" Practice Time</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(10).pow(getBuyableAmount(this.layer, this.id)) },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        21: {
            title() {return "<h2>Faster Turtles II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/100 CD2's Requirement Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD2's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(100).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        22: {
            title() {return "<h2>Faster Hens II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x10 CD1 Gain Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect().pow(-1))+" CD1 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { return new Decimal(10).pow(getBuyableAmount(this.layer, this.id)) },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        31: {
            title() {return "<h2>More Birds II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x10 CD4 Gain Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD4 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(10).pow(getBuyableAmount(this.layer, this.id))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        32: {
            title() {return "<h2>Purer Gold II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/1.05 CD5's Requirement Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD5's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() { 
                return new Decimal(1.05).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        33: {
            title() {return "<h2>Faster Eggs II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/1.05 CD6's Requirement Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD6's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(1.05).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        41: {
            title() {return "<h2>More Swans II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>x10 CD7 Gain Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD7 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(10).pow(getBuyableAmount(this.layer, this.id))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        42: {
            title() {return "<h2>Cheaper Maids II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))) },
            display() { return "<h3>/1.25 CD8's Requirement Per level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: /"+format(this.effect().pow(-1))+" CD8's Requirement</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(1.25).pow(getBuyableAmount(this.layer, this.id).times(-1))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        43: {
            title() {return "<h2>More Ladies I</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))).add(8) },
            display() { return "<h3>x1.1 CD9 Gain Per level (Capped at x1e308)</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD9 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal.min(new Decimal(1.1).pow(getBuyableAmount(this.layer, this.id)), new Decimal(1e308))
            },
            buy() {
                if(hasUpgrade("CD11New", 32)) player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
                if(hasUpgrade("CD11New", 33) && this.canAfford() && player[this.layer].BuyTotal.lt(250)) {
                    player[this.layer].BuyTotal = player[this.layer].BuyTotal.add(1)
                    this.buy();
                }
                player[this.layer].BuyTotal = new Decimal(0)
            },
        },
        51: {
            title() {return "<h2>More Pipers II</h2>"},
            cost(x) { return new Decimal.floor(new Decimal(1.25).pow(x.times(2))).times("e2e6") },
            display() { return "<h3>x10 CD11 Gain Per Level</h3><br><br><br><h2>Cost: "+format(this.cost())+"</h2><br><h3>Effect: x"+format(this.effect())+" CD11 Gain</h3>" },
            canAfford() { return player[this.layer].points.gte(this.cost()) },
            effect() {
                return new Decimal(10).pow(getBuyableAmount(this.layer, this.id))
            },
            buy() {
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            unlocked() {return hasUpgrade("CD11New", 44)}
        },
    },
    automate() {
        if(player[this.layer].points.gt(1.79e308) && !player[this.layer].BrInf) player[this.layer].points = new Decimal(1.79e308)
        if(hasMilestone("CD8New", 17) || hasUpgrade("CD11New", 32)) {
            for (let index = 0; index < 44; index++) {
                if(layers[this.layer].buyables[index]) {
                    if(layers[this.layer].buyables[index].canAfford()) {
                        layers[this.layer].buyables[index].buy()
                    }
                }
            }
        }
    },
})

addLayer("CD10New", {
    name: "lords a-leaping",
    symbol: "CD10",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#ffffff",
    requires: new Decimal("e4e3"),
    resource: "lords a-leaping",
    baseResource: "CD4",
    baseAmount() {return player['CD4New'].points},
    type: "static",
    exponent: 1,
    base: new Decimal("e2000"),
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)
            
        if(hasUpgrade("CD11New", 11)) mult = mult.times(1/1.1)

        // Exp
        let Exp = new Decimal(1)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte("e15000") || player[this.layer].points.gte(1) || inChallenge(this.layer, 11) || inChallenge(this.layer, 21) || inChallenge(this.layer, 22) || inChallenge(this.layer, 31) || inChallenge(this.layer, 32) || inChallenge(this.layer, 33) || inChallenge(this.layer, 41) || inChallenge(this.layer, 42) || inChallenge(this.layer, 43) || inChallenge(this.layer, 44)},
    branches: ["CD11New"],
    resetsNothing: true,
    autoPrestige() {return hasChallenge("CD10New", 44)},
    canBuyMax() {return hasChallenge("CD10New", 44)},
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 31)) masterKeep["upgrades"] = "upgrades"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["milestones"] = "milestones"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["buyables"] = "buyables"
        if(hasChallenge("CD10New", 44) || hasUpgrade("CD11New", 32)) masterKeep["points"] = "points"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}
        
        if(hasChallenge('CD10New', 21)) CD2Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}
        
        if(hasChallenge('CD10New', 22) || hasUpgrade("CD11New", 31)) CD3Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD4Keep = {}

        for (thing in masterKeep) {
			CD4Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD5Keep = {}

        for (thing in masterKeep) {
			CD5Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD6Keep = {}

        if(hasUpgrade("CD11New", 31)) CD6Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD6Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('CD4New', CD4Keep)
        layerDataReset('CD5New', CD5Keep)
        layerDataReset('CD6New', CD6Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Tenth Verse",
            body() { return "You Learn About What a Lord Means and Pray to The Lords of the Song. (This is a joke. There is no Song Lords Take this as like a Myth)" },
        },
    },
    tabFormat: {
        "Challenges": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
                "blank",
            ],
        },
    },
    challenges: {
        11: {
            name: "Lord 1. The Lord of Partridges",
            challengeDescription: "Confine yourself to CD1. Have all CD1 Trees to this Point Unlocked and Deactivate All Layers Below But CD1",
            goalDescription: "1e7,500 Practice Time",
            rewardDescription: "x1e500 CD1 Gain",
            canComplete: function() {return player["PTNew"].points.gte("e7500")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(1) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        21: {
            name: "Lord 2. The Lord of Turtle Doves",
            challengeDescription: "Confine yourself to CD2. Have all CD2 Milestones to this Point Unlocked and Deactivate All Layers Below But CD2",
            goalDescription: "1e6,666 Practice Time",
            rewardDescription: "Keep All CD2 Milestones on All Row 4 Resets",
            canComplete: function() {return player["PTNew"].points.gte("e6666")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(2) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        22: {
            name: "Lord 3. The Lord of French Hens",
            challengeDescription: "Confine yourself to CD3. Have all CD3 Challenges to this Point Unlocked and Deactivate All Layers Below But CD3",
            goalDescription: "1e8,500 Practice Time",
            rewardDescription: "x1e1e3 CD1 and CD4 Gains and Keep CD3 challenges on Row 4 Resets",
            canComplete: function() {return player["PTNew"].points.gte("e8500")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(3) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        31: {
            name: "Lord 4. The Lord of Calling Birds",
            challengeDescription: "Confine yourself to CD4. Deactivate All Layers Below But CD4",
            goalDescription: "1e9,500 Practice Time",
            rewardDescription: "Unlock a Tenth Buyable",
            canComplete: function() {return player["PTNew"].points.gte("e9500")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(4) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        32: {
            name: "Lord 5. The Lord of Gold Rings",
            challengeDescription: "Confine yourself to CD5. Deactivate All Layers Below But CD5",
            goalDescription: "1e11,111 Practice Time",
            rewardDescription: "+75% CD7/s and +20% CD9/s",
            canComplete: function() {return player["PTNew"].points.gte("e11111")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(5) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        33: {
            name: "Lord 6. The Lord of Geese a-laying",
            challengeDescription: "Confine yourself to CD6. Deactivate All Layers Below But CD6",
            goalDescription: "1e13,333 Practice Time",
            rewardDescription: "x1,000 Practice Time and CD1 Gains",
            canComplete: function() {return player["PTNew"].points.gte("e13333")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(6) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        41: {
            name: "Lord 7. The Lord of Swans a-swimming",
            challengeDescription: "Confine yourself to CD7. Deactivate All Layers below But CD1 and CD4",
            goalDescription: "1e16,000 Practice Time",
            rewardDescription: "x1e5,000 CD1 Gain and x1e1,000 CD4 Gain",
            canComplete: function() {return player["PTNew"].points.gte("e16000")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(7) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        42: {
            name: "Lord 8. The Lord of Maids a-Milking",
            challengeDescription: "Confine yourself to CD8. Deactivate All Layers below but CD2 and CD5",
            goalDescription: "1e16,666 Practice Time",
            rewardDescription: "^1.05 CD1, CD4, CD7, and CD9 Gains",
            canComplete: function() {return player["PTNew"].points.gte("e16666")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(8) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        43: {
            name: "Lord 9. The Lord of Ladies Dancing",
            challengeDescription: "Confine yourself to CD9. Deactivate All Layers below but CD1, CD2, and CD3",
            goalDescription: "1e30,000 Practice Time",
            rewardDescription: "^1.05 Practice Time Gain",
            canComplete: function() {return player["PTNew"].points.gte("e30000")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(9) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        44: {
            name: "Lord 10. The Lord of Lords a-Leaping",
            challengeDescription: "Confine yourself to CD10. Deactivate All Layers on this row and Below but this Layer",
            goalDescription: "1e18,555 Practice Time",
            rewardDescription: "x1e5,000 Pratice Time, CD1, CD4, CD7, CD9 Gains, Automate Everything to this Point and All Everything Costs Nothing and Resets Nothing",
            canComplete: function() {return player["PTNew"].points.gte("e18555")},
            completionLimit: 1,
            onEnter() {
                layers[this.layer].onPrestige(new Decimal(0))
            },
            unlocked() {return player[this.layer].points.gte(10) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
        51: {
            name: "Lord 11. The Lord of Pipers Piping",
            challengeDescription: "Confine yourself to CD10. Deactivate All Layers on this row and Below but this Layer. This does a CD11 Reset",
            goalDescription: "1e800,000 Practice Time",
            rewardDescription: "Autogain 100% of CD11/s",
            canComplete: function() {return player["PTNew"].points.gte("e800e3")},
            completionLimit: 1,
            onEnter() {
                layers["CD11New"].onPrestige(new Decimal(0))
            },
            unlocked() {return (player[this.layer].points.gte(11) && hasUpgrade("CD11New", 44)) || inChallenge(this.layer, this.id) || hasChallenge(this.layer, this.id)},
        },
    },
})

addLayer("CD11New", {
    name: "pipers piping",
    symbol: "CD11",
    position: 1,
    startData() { return {
        unlocked: false,
		points: new Decimal(0),
    }},
    color: "#e1e08c",
    requires: new Decimal("e40e3"),
    resource: "pipers piping",
    baseResource: "CD7",
    baseAmount() {return player['CD7New'].points},
    type: "normal",
    exponent: 0.00001,
    roundUpCost: true,
    gainMult() {
        gain = new Decimal(0)

        // Base
        let base = new Decimal(1)

        // Mult
        let mult = new Decimal(1)

        if(hasUpgrade("CD1New", 10021)) mult = mult.times(upgradeEffect('CD1New', 10021))
            
        if(getBuyableAmount("CD4New", 51).gte(1)) mult = mult.times(buyableEffect("CD4New", 51))
            
        //if(getBuyableAmount("CD9New", 51).gte(1)) mult = mult.times(buyableEffect("CD9New", 51))

        if(hasChallenge("CD6New", 51)) mult = mult.times(1e10)

        // Exp
        let Exp = new Decimal(1)

        if(hasChallenge('CD3New', 51)) Exp = Exp.times(1.05)

        if(hasUpgrade("CD11New", 51)) Exp = Exp.times(1.5)

        // Raw
        let Raw = new Decimal(0)

        gain = base.times(mult).pow(Exp).add(Raw)

        return gain
    },
    gainExp() {
        return new Decimal(1)
    },
    row: "ghost",
    layerShown() {return player["PTNew"].points.gte("e43000") || player[this.layer].points.gte(1) || player[this.layer].upgrades.length > 0},
    branches: ["PTNew"],
    passiveGeneration() {
        let Gen = new Decimal(0)

        if(hasChallenge("CD10New", 51)) Gen = Gen.add(1)

        if(Gen.gt(0)) return Gen
    },
    resetsNothing: true,
    onPrestige(gain) {
        let masterKeep = ["BrInf"]

        if(hasMilestone("CD8New", 22)) masterKeep["upgrades"] = "upgrades"
        if(hasMilestone("CD8New", 22)) masterKeep["milestones"] = "milestones"
        if(hasMilestone("CD8New", 22)) masterKeep["buyables"] = "buyables"
        if(hasMilestone("CD8New", 22)) masterKeep["points"] = "points"
        if(hasMilestone("CD8New", 22)) masterKeep["challenges"] = "challenges"

        let PTKeep = {start: "start"}

        for (thing in masterKeep) {
			PTKeep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD1Keep = {}

        for (thing in masterKeep) {
			CD1Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD2Keep = {}

        if(hasUpgrade("CD11New", 31)) CD2Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD2Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD3Keep = {}

        if(hasUpgrade("CD11New", 31)) CD3Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD3Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD4Keep = {}

        for (thing in masterKeep) {
			CD4Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD5Keep = {}

        if(hasUpgrade("CD11New", 31)) CD5Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD5Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD6Keep = {}

        if(hasUpgrade("CD11New", 31)) CD6Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD6Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD7Keep = {}

        for (thing in masterKeep) {
			CD7Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD8Keep = {}

        if(hasUpgrade("CD11New", 33)) CD8Keep["milestones"] = "milestones"

        for (thing in masterKeep) {
			CD8Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD9Keep = {}

        for (thing in masterKeep) {
			CD9Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        let CD10Keep = {}

        if(hasUpgrade("CD11New", 33)) CD10Keep["challenges"] = "challenges"

        for (thing in masterKeep) {
			CD10Keep[masterKeep[thing]] = masterKeep[thing]
	    }

        layerDataReset('CD1New', CD1Keep)
        layerDataReset('CD2New', CD2Keep)
        layerDataReset('CD3New', CD3Keep)
        layerDataReset('CD4New', CD4Keep)
        layerDataReset('CD5New', CD5Keep)
        layerDataReset('CD6New', CD6Keep)
        layerDataReset('CD7New', CD7Keep)
        layerDataReset('CD8New', CD8Keep)
        layerDataReset('CD9New', CD9Keep)
        layerDataReset('CD10New', CD10Keep)
        layerDataReset('PTNew', PTKeep)
    },
    infoboxes: {
        1: {
            title: "Your Eleventh Verse",
            body() { return "A pipe is a type of instrument" },
        },
    },
    tabFormat: {
        "Upgrades": {
            content: [
                ["infobox", 1],
                ["display-text",
                function() { return 'You have ' + format(player[this.layer].points) + ' ' + layers[this.layer].resource },
                { "color": "#dadada", "font-size": "24px" }],
                "blank",
                "prestige-button",
                "blank",
                "blank",["upgrade-tree", {1: {1: 11}, 2: {1: 21, 2: 22}, 3: {1: 31, 2: 32, 3: 33}, 4: {1: 41, 2: 42, 3: 43, 4: 44}, 5: {1: 51}, 6: {1: 61}}],
                "blank",
                "blank",
            ],
        },
    },
    upgrades: {
        11: {
            title: "Finale Boost I #1",
            description() {
                return "x100 Pratice Time and CD1 Gains, x20 CD4 Gain, x5 CD7 and CD9 Gains, /25 CD2's, CD3's Requirements, /1.25 CD5's and CD6's Requirements, and /1.1 CD8 and CD10 Requirements"
            },
            cost: new Decimal(1),
            branches: [21],
        },
        21: {
            title: "Finale Boost II #2",
            description() {
                if(hasUpgrade(this.layer, 11)) return "x20 Pratice Time and CD1 Gains /10 CD2's, CD3's Requirements, Autobuy the first 9 CD1 Upgrade Trees, and Autobuy and Maxbuy CD2, CD3, CD5 and CD6"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [22],
        },
        22: {
            title: "Finale Boost III #3",
            description() {
                if(hasUpgrade(this.layer, 21)) return "x15 CD4 Gain, x5 Practice Time Gain, and +100% CD1/s, CD4/s, CD7/s, and CD9/s"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [31],
        },
        31: {
            title() {
                if(hasUpgrade(this.layer, 11)) return "QoL I #4"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 22)) return "Keep CD6 and CD3 Challenges, CD5, CD2 Milestones on this reset and Resets Below, and Keep All Upgrades on All resets Below"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [32],
        },
        32: {
            title() {
                if(hasUpgrade(this.layer, 21)) return "QoL II #5"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 31)) return "All resets Below Resets Nothing and Autobuy Buyables and they Cost Nothing"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [33],
        },
        33: {
            title() {
                if(hasUpgrade(this.layer, 22)) return "QoL III #6"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 32)) return "Maxbuy upto 250 on All Buyables and Keep CD8 Milestones and CD10 Challenges on this Reset (Notice will Make Game Laggy)"
                return "Locked"
            },
            cost: new Decimal(1),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [41],
        },
        41: {
            title() {
                if(hasUpgrade(this.layer, 31)) return "Expansion VII #7"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 33)) return "Unlock Another CD1 Upgrade Tree"
                return "Locked"
            },
            cost: new Decimal(100e3),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [42],
        },
        42: {
            title() {
                if(hasUpgrade(this.layer, 32)) return "Expansion VIII #8"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 41)) return "Unlock More CD2 Milestones and Another CD3 Challenge"
                return "Locked"
            },
            cost: new Decimal(1e9),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [43],
        },
        43: {
            title() {
                if(hasUpgrade(this.layer, 33)) return "Expansion IX #9"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 42)) return "Unlock Another CD4 Buyable, CD5 Milestone, and CD6 Challenge"
                return "Locked"
            },
            cost: new Decimal(1e15),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [44],
        },
        44: {
            title() {
                if(hasUpgrade(this.layer, 41)) return "Expansion X #10"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 43)) return "Unlock another CD7 Upgrade Tree, Another CD8 Milestone, Another CD9 Buyable, and Another CD10 Challenge"
                return "Locked"
            },
            cost: new Decimal(1e100),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [51],
        },
        51: {
            title() {
                if(hasUpgrade(this.layer, 42)) return "Prep I #11"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 44)) return "^1.5 CD11 Gain"
                return "Locked"
            },
            cost: new Decimal("e75e3"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
        61: {
            title() {
                if(hasUpgrade(this.layer, 43)) return "Prep II #12"
                return "???"
            },
            description() {
                if(hasUpgrade(this.layer, 51)) return "^2 Practice Time Gain"
                return "Locked"
            },
            cost: new Decimal("e150e3"),
            canAfford() {return player[this.layer].points.gte(this.cost) && this.description() != "Locked"},
            branches: [61],
        },
    },
})

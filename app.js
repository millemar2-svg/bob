elements.enriched_uranium = {
    color: "#88ff00",
    behavior: behaviors.POWDER,
    category: "nuclear",
    state: "solid",
    density: 19100,
    tempHigh: 1132,
    stateHigh: "molten_uranium",
    conduct: 0.8,
    onTick: function(pixel) {
        let neighbors = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let i = 0; i < neighbors.length; i++) {
            let neighbor = pixelMap[pixel.x + neighbors[i][0]]?.[pixel.y + neighbors[i][1]];
            if (neighbor && neighbor.element === "enriched_uranium") {
                pixel.temp += 10;
                if (pixel.temp > 2000) {
                    explode(pixel.x, pixel.y, 15);
                }
            }
        }
    }
};

elements.heavy_water = {
    color: "#4466ff",
    behavior: behaviors.LIQUID,
    category: "nuclear",
    state: "liquid",
    density: 1100,
    tempHigh: 101,
    stateHigh: "steam",
    onTick: function(pixel) {
        let neighbors = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let i = 0; i < neighbors.length; i++) {
            let neighbor = pixelMap[pixel.x + neighbors[i][0]]?.[pixel.y + neighbors[i][1]];
            if (neighbor && neighbor.element === "enriched_uranium") {
                pixel.temp += 50;
                neighbor.temp += 50;
            }
        }
    }
};

elements.graphite_control_rod = {
    color: "#222222",
    behavior: behaviors.WALL,
    category: "nuclear",
    state: "solid",
    density: 2200,
    tempHigh: 3600,
    onTick: function(pixel) {
        let neighbors = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let i = 0; i < neighbors.length; i++) {
            let neighbor = pixelMap[pixel.x + neighbors[i][0]]?.[pixel.y + neighbors[i][1]];
            if (neighbor && neighbor.element === "enriched_uranium") {
                neighbor.temp -= 20;
            }
        }
    }
};

elements.nuclear_waste = {
    color: "#4e5e3e",
    behavior: behaviors.STAIN,
    category: "nuclear",
    state: "liquid",
    density: 1500,
    temp: 100,
    reactions: {
        "water": { elem1: "nuclear_waste", elem2: "dirty_water" }
    }
};

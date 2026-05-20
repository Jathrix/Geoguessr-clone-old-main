// MAPUA Game Configuration

const MAPUA_CONFIG = {
    TOTAL_ROUNDS: 10,
    MAX_POINTS_PER_ROUND: 100,
    MAX_DISTANCE_PIXELS: 9000, // Maximum distance before 0 points
    SCALE_FACTOR: 2, // pixels to meters conversion (adjust based on your floor plan)
    LEADERBOARD_STORAGE_KEY: 'MAPUA_leaderboard',
    MAX_LEADERBOARD_ENTRIES: 10,

    // Floor data with image metadata
    LOCATIONS: [
        {
            id: 'img_001',
            image_url: 'mapua/locations/2ndLABSIDE_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor2.png',
            floor: 2,
            true_x: 899,
            true_y: 575,
            description: '2nd Floor - Lab Side (Left)'
        },
        {
            id: 'img_002',
            image_url: 'mapua/locations/2ndLABSIDE_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor2.png',
            floor: 2,
            true_x: 2722,
            true_y: 1568,
            description: '2nd Floor - Lab Side (Right)'
        },
        {
            id: 'img_003',
            image_url: 'mapua/locations/2ndSHSSIDE_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor2.png',
            floor: 2,
            true_x: 1983,
            true_y: 774,
            description: '2nd Floor - SHS Side (Left)'
        },
        {
            id: 'img_004',
            image_url: 'mapua/locations/2ndSHSSIDE_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor2.png',
            floor: 2,
            true_x: 2293,
            true_y: 1055,
            description: '2nd Floor - SHS Side (Right)'
        },
        {
            id: 'img_005',
            image_url: 'mapua/locations/3rdCINEMASIDE_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor3.png',
            floor: 3,
            true_x: 2960,
            true_y: 1440,
            description: '3rd Floor - Cinema Side (Left)'
        },
        {
            id: 'img_006',
            image_url: 'mapua/locations/3rdCINEMASIDE_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor3.png',
            floor: 3,
            true_x: 1155,
            true_y: 626,
            description: '3rd Floor - Cinema Side (Right)'
        },
        {
            id: 'img_007',
            image_url: 'mapua/locations/3rdLIBSIDE_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor3.png',
            floor: 3,
            true_x: 1270,
            true_y: 1068,
            description: '3rd Floor - Library Side (Left)'
        },
        {
            id: 'img_008',
            image_url: 'mapua/locations/3rdLIBSIDE_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor3.png',
            floor: 3,
            true_x: 1645,
            true_y: 1091,
            description: '3rd Floor - Library Side (Right)'
        },
        {
            id: 'img_009',
            image_url: 'mapua/locations/4th_floor_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor4.png',
            floor: 4,
            true_x: 0,
            true_y: 0,
            description: '4th Floor (Left) - placeholder'
        },
        {
            id: 'img_010',
            image_url: 'mapua/locations/4th_floor_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor4.png',
            floor: 4,
            true_x: 0,
            true_y: 0,
            description: '4th Floor (Right) - placeholder'
        },
        {
            id: 'img_011',
            image_url: 'mapua/locations/5th_floor_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor5.png',
            floor: 5,
            true_x: 1078,
            true_y: 833,
            description: '5th Floor (Left)'
        },
        {
            id: 'img_012',
            image_url: 'mapua/locations/5th_floor_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor5.png',
            floor: 5,
            true_x: 1834,
            true_y: 866,
            description: '5th Floor (Right)'
        },
        {
            id: 'img_013',
            image_url: 'mapua/locations/6th_floor_left.jpg',
            floor_plan_url: 'mapua/floorplans/floor6.png',
            floor: 6,
            true_x: 1029,
            true_y: 797,
            description: '6th Floor (Left)'
        },
        {
            id: 'img_014',
            image_url: 'mapua/locations/6th_floor_middle.jpg',
            floor_plan_url: 'mapua/floorplans/floor6.png',
            floor: 6,
            true_x: 1280,
            true_y: 814,
            description: '6th Floor (Middle)'
        },
        {
            id: 'img_015',
            image_url: 'mapua/locations/6th_floor_right.jpg',
            floor_plan_url: 'mapua/floorplans/floor6.png',
            floor: 6,
            true_x: 3236,
            true_y: 828,
            description: '6th Floor (Right)'
        },
        {
            id: 'img_016',
            image_url: 'mapua/locations/Balcony.jpg',
            floor_plan_url: 'mapua/floorplans/floor6.png',
            floor: 6,
            true_x: 0,
            true_y: 0,
            description: 'Balcony - placeholder'
        },
        {
            id: 'img_017',
            image_url: 'mapua/locations/CAFETERIA.jpg',
            floor_plan_url: 'mapua/floorplans/ground.png',
            floor: 0, 
            true_x: 244,
            true_y: 816,
            description: 'Cafeteria'
        },
        {
            id: 'img_018',
            image_url: 'mapua/locations/LIBRARY.jpg',
            floor_plan_url: 'mapua/floorplans/floor3.png',
            floor: 3,
            true_x: 298,
            true_y: 684,
            description: 'Library'
        },
        {
            id: 'img_019',
            image_url: 'mapua/locations/NEWTAMBAYAN.jpg',
            floor_plan_url: 'mapua/floorplans/ground.png',
            floor: 0, 
            true_x: 908,
            true_y: 1195,
            description: 'New Tambayan'
        }
    ],

    // Floor labels
    FLOORS: [
        'Ground Floor',
        '1st Floor',
        '2nd Floor',
        '3rd Floor',
        '4th Floor',
        '5th Floor',
        '6th Floor'
    ]
};
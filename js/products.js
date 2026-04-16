document.addEventListener('DOMContentLoaded', function() {    const products = [
        // Shoes - each color variant as separate product
        {
            id: 1,
            name: "Classic Leather Office bag",
            category: "laptop-bags",
            price: 2900,
            image: "images/products/of-bg-p1.jpg",
            color: "Black",
            colorGroup: "oxford",
            relatedColors: [
                { color: "Brown", image: "images/products/of-bg-p2.jpg" },
                { color: "Dark Brown", image: "images/products/of-bg-p3.jpg" },
                { color: "Burgundy", image: "images/products/of-bg-p4.jpg" }
            ],
        },
        {
            id: 2,
            name: "Classic Leather Office bag",
            category: "laptop-bags",
            price: 3000,
            image: "images/products/of-bg-r1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/of-bg-r2.jpg" },
                { color: "Brown", image: "images/products/of-bg-r3.jpg" }
            ],
          //  sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]
        },
        {
            id: 3,
            name: "Executive Leather office bag",
            category: "laptop-bags",
            price: 2900,
            image: "images/products/of-bg-s1.jpg",
            color: "Black ",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/of-bg-s2.jpg" },
              { color: "Brown", image: "images/products/of-bg-s4.jpg" },
              { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        
        {
            id: 4,
            name: "Minimalist Leather Office bag",
            category: "laptop-bags",
            price: 3000,
            image: "images/products/of-bg-t1.jpg",
            color: "Brown",
            colorGroup: "backpack",
            relatedColors: [
             { color: "Navy", image: "images/products/of-bg-t2.jpg" },
             { color: "Dark Brown", image: "images/products/of-bg-t3.jpg" },
            ]
        },
        
        {
            id: 5,
            name: "Minimalist Office Bag",
            category: "laptop-bags",
            price: 3700,
            image: "images/products/of-bg-u1.jpg",
            color: "Dark Grey",
            colorGroup: "bifold",
        },
       
        {
            id: 6,
            name: "Classic Leather Office Bag",
            category: "bags",
            price: 2600,
            image: "images/products/of-bg-v1.jpg",
            color: "Black",
            colorGroup: "dressbelt",
            relatedColors: [
                { color: "Navy", image: "images/products/of-bg-v2.jpg" }
            ],
          //  sizes: ["28\"", "30\"", "32\"", "34\"", "36\"", "38\"", "40\""]
        },
        {
            id: 7,
            name: "Casual Leather Office Bag",
            category: "laptop-bags",
            price: 4200,
            image: "images/products/of-bg-w1.jpg",
            color: "Navy",
            colorGroup: "reversible",
            relatedColors: [
                { color: "Olive", image: "images/products/of-bg-w2.jpg" },
                 { color: "Brown", image: "images/products/of-bg-w4.jpg" },
                { color: "Burgundy", image: "images/products/of-bg-w3.jpg" }

            ],
            //sizes: ["28\"", "30\"", "32\"", "34\"", "36\"", "38\""]
        },
         {
            id: 8,
            name: "Classic Leather Office bag",
            category: "office-bags",
            price: 3500,
            image: "images/products/of-bg-x1.jpg",
            color: "Brown",
            colorGroup: "oxford",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/of-bg-x2.jpg" },
                { color: "Navy", image: "images/products/of-bg-x3.jpg" }
            ],
        },
        {
            id: 9,
            name: "Classic Leather Office bag",
            category: "bags",
            price: 3300,
            image: "images/products/of-bg-y1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/of-bg-y2.jpg" },
                { color: "Olive", image: "images/products/of-bg-y4.jpg" },
                { color: "Brown", image: "images/products/of-bg-y3.jpg" }
            ],
          //  sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]
        },
 
        {
            id: 10,
            name: "Executive Leather office bag",
            category: "bags",
            price: 5300,
            image: "images/products/of-bg-z1.jpg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
                { color: "Brown", image: "images/products/of-bg-z2.jpg" }            ]
        },
         {
            id: 11,
            name: "Classic Office & Travel bag",
            category: "bags",
            price: 4900,
            image: "images/products/oft-bg-a1.jpg",
            color: "Navy",
            colorGroup: "oxford",
           
        },
        {
            id: 12,
            name: "Classic Leather Trolley bag",
            category: "trolley-bags",
            price: 5000,
            image: "images/products/t-bg-a1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/t-bg-a2.jpg" },
             //   { color: "Brown", image: "images/products/of-bg-r3.jpg" }
            ],
          //  sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43"]
        },
        
           {
            id: 13,
            name: "Classic Leather Office bag",
            category: "Hand-bags",
            price: 2700,
            image: "images/products/hb-v1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "White", image: "images/products/hb-v2.jpg" },
                { color: "Burgundy", image: "images/products/hb-v3.jpg" }
            ],
                },
         {
            id: 14,
            name: "Classic Leather Hand bag",
            category: "bags",
            price: 3100,
            image: "images/products/hb-w1.jpg",
            color: "Navy",
            colorGroup: "handbags",
            relatedColors: [
                { color: "Cognac", image: "images/products/hb-w2.jpg" },
                  { color: "Black", image: "images/products/hb-w3.jpg" },
                { color: "Black", image: "images/products/hb-w4.jpg" },
                { color: "Navy", image: "images/products/hb-w5.jpg" },
                 { color: "Dark Brown", image: "images/products/hb-w6.jpg" },
                { color: "Olive", image: "images/products/hb-w7.jpg" },             
                { color: "Brown", image: "images/products/hb-w8.jpg" }
            ],
                },
         {
            id: 15,
            name: "Women's Leather Hand bag",
            category: "handbags",
            price: 2800,
            image: "images/products/hb-x1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb-x2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-x3.jpg" },
                { color: "Olive", image: "images/products/hb-x4.jpg" },
                { color: "Black", image: "images/products/hb-x5.jpg" }
            ],
        },
        {
            id: 16,
            name: "Classic Leather Hand bag",
            category: "handbags",
            price: 2370,
            image: "images/products/hb-y1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb-y2.jpg" },
                { color: "Brown", image: "images/products/hb-y3.jpg" },
                { color: "Black", image: "images/products/hb-y4.jpg" }            ],
        },
        {
            id: 17,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb-z1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb-z2.jpg" },
                { color: "Olive", image: "images/products/hb-z3.jpg" },
                { color: "Burgundy", image: "images/products/hb-z4.jpg" },
                { color: "Black", image: "images/products/hb-z5.jpg" }
            ],
        },
         {
            id: 18,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3300,
            image: "images/products/hb-o1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb-o2.jpg" },
                { color: "Brown", image: "images/products/hb-o3.jpg" },
                { color: "Black", image: "images/products/hb-o4.jpg" },
            ],
        },
         {
            id: 19,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2650,
            image: "images/products/hb-p1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb-p2.jpg" },
                { color: "Olive", image: "images/products/hb-p3.jpg" },
                { color: "Dark Brown", image: "images/products/hb-p4.jpg" },
                { color: "Black", image: "images/products/hb-p5.jpg" }
            ],
        },
         {
            id: 20,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3450,
            image: "images/products/hb-q1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb-q2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-q3.jpg" },
                { color: "Black", image: "images/products/hb-q4.jpg" },
                { color: "Cognac", image: "images/products/hb-q5.jpg" }
            ],
        },
         {
            id: 21,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/hb-r1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb-r2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-r3.jpg" },
                { color: "Olive", image: "images/products/hb-r4b.jpg" },
            ],
        },
         {
            id: 22,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb-s1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb-s2.jpg" },
                { color: "Olive", image: "images/products/hb-s3.jpg" },
           
            ],
        },
         {
            id: 23,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb-t1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb-t2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-t3.jpg" },
                { color: "Black", image: "images/products/hb-t4.jpg" },
                { color: "Brown", image: "images/products/hb-t5.jpg" }
            ],
        },
        {
            id: 24,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/hb-u1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb-u2.jpg" },
              { color: "Brown", image: "images/products/hb-u3.jpg" }

            ],
        },
        {
            id: 25,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/hb-n1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb-n2.jpg" },
                { color: "Brown", image: "images/products/hb-n4.jpg" },
              { color: "Dark Brown", image: "images/products/hb-n3.jpg" }

            ],
        },
        {
            id: 26,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb-m1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Cognac", image: "images/products/hb-m2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-m4.jpg" },
                 { color: "Black", image: "images/products/hb-m5.jpg" },
                { color: "Burgundy", image: "images/products/hb-m3.jpg" }

            ],
        },
        {
            id: 27,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3400,
            image: "images/products/hb-l1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb-l2.jpg" },
              { color: "Brown", image: "images/products/hb-l3.jpg" }

            ],
        },
        {
            id: 28,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/hb-j1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb-j2.jpg" }
            ],
        },
        {
            id: 29,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3400,
            image: "images/products/hb-i1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb-i2.jpg" },
                { color: "Brown", image: "images/products/hb-i3.jpg" }

            ],
        },
        {
            id: 30,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/hb-h1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb-h2.jpg" },
                { color: "Olive", image: "images/products/hb-h4.jpg" },
                { color: "Dark Brown", image: "images/products/hb-h5.jpg" },
                { color: "Black", image: "images/products/hb-h3.jpg" }

            ],
        },
         {
            id: 31,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2100,
            image: "images/products/hb-g1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb-g2.jpg" },
                { color: "Olive", image: "images/products/hb-g3.jpg" },
                { color: "Black", image: "images/products/hb-g4.jpg" },
                { color: "Burgundy", image: "images/products/hb-g5.jpg" },
                { color: "Dark Brown", image: "images/products/hb-g6.jpg" }

            ],
        },
         {
            id: 32,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2100,
            image: "images/products/hb-f1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb-f2.jpg" },
                { color: "Brown", image: "images/products/hb-f3.jpg" },
                { color: "Dark Brown", image: "images/products/hb-f4.jpg" }
            ],
        },
        {
            id: 33,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/hb-d1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb-d2.jpg" }

            ],
        },

        {
            id: 34,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/hb-c1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb-c2.jpg" },
                { color: "Dark Brown", image: "images/products/hb-c3.jpg" },
            ],
        },
         {
            id: 35,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 4100,
            image: "images/products/hb-b1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb-b2.jpg" },
            ],
        },
         {
            id: 36,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb-a1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb-a2.jpg" },
                { color: "Brown", image: "images/products/hb-a3.jpg" },
                { color: "Burgundy", image: "images/products/hb-a4.jpg" },
                { color: "Dark Brown", image: "images/products/hb-a5.jpg" },
                { color: "Navy", image: "images/products/hb-a6.jpg" },
           
            ],
        },
         {
            id: 37,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3650,
            image: "images/products/hb1-z1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb1-z2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-z3.jpg" },
                { color: "Olive", image: "images/products/hb1-z4.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-z5.jpg" },
                { color: "Brown", image: "images/products/hb1-z6.jpg" },
            ],
        },
        {
            id: 38,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb1-y1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb1-y2.jpg" },
              { color: "Dark Brown", image: "images/products/hb1-y3.jpg" },
              { color: "Burgundy", image: "images/products/hb1-y4.jpg" },

            ],
        },
        {
            id: 39,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3450,
            image: "images/products/hb1-x1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb1-x2.jpg" },
                { color: "Olive", image: "images/products/hb1-x3.jpg" },
              { color: "Burgundy", image: "images/products/hb1-x4.jpg" },
              { color: "Navy", image: "images/products/hb1-x5.jpg" }


            ],
        },
        {
            id: 40,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2760,
            image: "images/products/hb1-w1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Cognac", image: "images/products/hb1-w2.jpg" },
                { color: "Black", image: "images/products/hb1-w3.jpg" },
                

            ],
        },
        {
            id: 41,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb1-v1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb1-v2.jpg" },
              { color: "Brown", image: "images/products/hb1-v3.jpg" }

            ],
        },
        {
            id: 42,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/hb1-u1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb1-u2.jpg" },
                { color: "Brown", image: "images/products/hb1-u3.jpg" }
            ],
        },
        {
            id: 43,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3450,
            image: "images/products/hb1-t1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb1-t2.jpg" },
                { color: "Brown", image: "images/products/hb1-t3.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-t4.jpg" }

            ],
        },
        {
            id: 44,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3300,
            image: "images/products/hb1-s1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-s2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-s3.jpg" },
                { color: "Navy", image: "images/products/hb1-s4.jpg" }
               
            ],
        },
         {
            id: 45,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2750,
            image: "images/products/hb1-r1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-r2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-r3.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-r4.jpg" },
                { color: "Brown", image: "images/products/hb1-r5.jpg" },
                { color: "Black", image: "images/products/hb1-r6.jpg" }

            ],
        },
         {
            id: 46,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb1-q1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb1-q2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-q3.jpg" },
                { color: "Black", image: "images/products/hb1-q4.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-q5.jpg" },
                { color: "Burgundy", image: "images/products/hb1-q6.jpg" },
                { color: "Black", image: "images/products/hb1-q7.jpg" }
            ],
        },
       {
            id: 47,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb1-p1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb1-p2.jpg" },
              { color: "Brown", image: "images/products/hb1-p3.jpg" },
               { color: "Brown", image: "images/products/hb1-p4.jpg" },
                { color: "Burgundy", image: "images/products/hb1-p5.jpg" },
                { color: "Black", image: "images/products/hb1-p6.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-p7.jpg" },
                { color: "Burgundy", image: "images/products/hb1-p8.jpg" },
              

            ],
        },
        {
            id: 48,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/hb1-o1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "", image: "images/products/hb1-o2.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-o3.jpg" },
                { color: "Burgundy", image: "images/products/hb1-o4.jpg" },
                { color: "Olive", image: "images/products/hb1-o5.jpg" },
                { color: "Brown", image: "images/products/hb1-o6.jpg" },
                { color: "Olive", image: "images/products/hb1-o7.jpg" },
              
            ],
        },
        {
            id: 49,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3450,
            image: "images/products/hb1-n1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-n2.jpg" },
                { color: "Olive", image: "images/products/hb1-n3.jpg" },
                { color: "", image: "images/products/hb1-n4.jpg" }

            ],
        },
        {
            id: 50,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb1-m1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb1-m2.jpg" },
                { color: "Black", image: "images/products/hb1-m3.jpg" },
                 { color: "Burgundy", image: "images/products/hb1-m4.jpg" },
                { color: "Black", image: "images/products/hb1-m5.jpg" },
                 { color: "Navy", image: "images/products/hb1-m6.jpg" },
                { color: "", image: "images/products/hb1-m7.jpg" }
               
            ],
        },
         {
            id: 51,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb1-l1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-l2.jpg" },
                { color: "Brown", image: "images/products/hb1-l3.jpg" },
                { color: "Burgundy", image: "images/products/hb1-l4.jpg" },
                { color: "Navy", image: "images/products/hb1-l5.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-l6.jpg" },
                { color: "Brown", image: "images/products/hb1-l7.jpg" },
                { color: "Olive", image: "images/products/hb1-l8.jpg" },
                { color: "Black", image: "images/products/hb1-l9.jpg" }

            ],
        },
         {
            id: 52,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/hb1-k1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb1-k2.jpg" },
                { color: "Brown", image: "images/products/hb1-k3.jpg" },
                { color: "Navy", image: "images/products/hb1-k4.jpg" },
                { color: "Black", image: "images/products/hb1-k5.jpg" },
                { color: "Black", image: "images/products/hb1-k6.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-k7.jpg" },
               
            ],
        },
        {
            id: 53,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 4100,
            image: "images/products/hb1-j1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-j2.jpg" },
                { color: "Black", image: "images/products/hb1-j3.jpg" },
                { color: "Olive", image: "images/products/hb1-j4.jpg" },
                { color: "", image: "images/products/hb1-j5.jpg" },
                { color: "Burgundy", image: "images/products/hb1-j6.jpg" },
               

            ],
        },
        {
            id: 54,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2140,
            image: "images/products/hb1-i1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb1-i2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-i3.jpg" },
                { color: "Olive", image: "images/products/hb1-i4.jpg" },
            ],
        },
        {
            id: 55,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2750,
            image: "images/products/hb1-h1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
               
                { color: "Olive", image: "images/products/hb1-h3.jpg" },
            ],
        },
        {
            id: 56,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb1-g1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb1-g2.jpg" },
                { color: "Burgundy", image: "images/products/hb1-g3.jpg" },
                { color: "Olive", image: "images/products/hb1-g4.jpg" },
        
            ],
        },
        {
            id: 57,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2750,
            image: "images/products/hb1-f1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            
        },
        {
            id: 58,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb1-e1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb1-e2.jpg" },
                { color: "Brown", image: "images/products/hb1-e3.jpg" },
                { color: "Navy", image: "images/products/hb1-e4.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-e5.jpg" },
                { color: "Burgundy", image: "images/products/hb1-e6.jpg" },

            ],
        },
        {
            id: 59,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1900,
            image: "images/products/hb1-d1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb1-d2.jpg" },
                { color: "Brown", image: "images/products/hb1-d3.jpg" },
                { color: "Black", image: "images/products/hb1-d4.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-d5.jpg" },

            ],
        },
        {
            id: 60,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb1-c1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb1-c2.jpg" },
                { color: "Brown", image: "images/products/hb1-c3.jpg" },

            ],
        },
        {
            id: 61,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2800,
            image: "images/products/hb1-b1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb1-b2.jpg" },
                { color: "Brown", image: "images/products/hb1-b3.jpg" },
                { color: "Burgundy", image: "images/products/hb1-b4.jpg" },

            ],
        },

        
        {
            id: 62,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb1-a1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb1-a2.jpg" },
                { color: "Dark Brown", image: "images/products/hb1-a3.jpg" },
                { color: "Black", image: "images/products/hb1-a4.jpg" },
                { color: "Black", image: "images/products/hb1-a5.jpg" },
                { color: "Black", image: "images/products/hb1-a6.jpg" },
                { color: "", image: "images/products/hb1-a7.jpg" },
            ],
        },
        {
            id: 63,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-z1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-z2.jpg" },
                { color: "Brown", image: "images/products/hb2-z3.jpg" },
                { color: "Burgundy", image: "images/products/hb2-z4.jpg" },
                { color: "Navy", image: "images/products/hb2-z5.jpg" },
            ],
        },
       {
            id: 64,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/hb2-y1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-y2.jpg" },
                { color: "Black", image: "images/products/hb2-y3.jpg" },
                { color: "Navy", image: "images/products/hb2-y4.jpg" },
                { color: "Olive", image: "images/products/hb2-y5.jpg" },
                { color: "Burgundy", image: "images/products/hb2-y6.jpg" }
            ],
        },
        
           {
            id: 65,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-x1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-x2.jpg" },
                { color: "Burgundy", image: "images/products/hb2-x3.jpg" },
                
            ],
        },
           {
            id: 66,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-w1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-w2.jpg" },
                { color: "Burgundy", image: "images/products/hb2-w3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-w4.jpg" },
                { color: "Brown", image: "images/products/hb2-w5.jpg" },
                { color: "Navy", image: "images/products/hb2-w6.jpg" },
                { color: "Black", image: "images/products/hb2-w7.jpg" }
            ],
        },
           {
            id: 67,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-v1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
               
            ],
        },
         {
            id: 68,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-u1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
               
            ],
        },
         {
            id: 69,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/hb2-t1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
               
            ],
        },
        {
            id: 70,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3400,
            image: "images/products/hb2-s1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-s2.jpg" },
                { color: "Black", image: "images/products/hb2-s3.jpg" },
                { color: "Burgundy", image: "images/products/hb2-s4.jpg" },
                { color: "Navy", image: "images/products/hb2-s5.jpg" },
                { color: "Navy", image: "images/products/hb2-s6.jpg" },
                { color: "Black", image: "images/products/hb2-s7.jpg" }
            ],
        },
        {
            id: 71,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3880,
            image: "images/products/hb2-r1.jpg",
            color: "",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb2-r2.jpg" },
                { color: "Olive", image: "images/products/hb2-r3.jpg" },
                { color: "Navy", image: "images/products/hb2-r4.jpg" },
                { color: "Brown", image: "images/products/hb2-r5.jpg" },
                { color: "Brown", image: "images/products/hb2-r6.jpg" },
                { color: "Olive", image: "images/products/hb2-r7.jpg" },
                { color: "Burgundy", image: "images/products/hb2-r8.jpg" }
            ],
        },
        {
            id: 72,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2380,
            image: "images/products/hb2-q1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb2-q2.jpg" },
                { color: "Brown", image: "images/products/hb2-q3.jpg" },
            ],
        },
        {
            id: 73,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1570,
            image: "images/products/hb2-p1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb2-p2.jpg" },
                { color: "Olive", image: "images/products/hb2-p3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-p4.jpg" },
            ],
        },
        {
            id: 74,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2900,
            image: "images/products/hb2-o1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb2-o2.jpg" },
                { color: "Brown", image: "images/products/hb2-o3.jpg" },
                { color: "Olive", image: "images/products/hb2-o4.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-o5.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-o6.jpg" },
               
            ],
        },
        {
            id: 75,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/hb2-n1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb2-n2.jpg" },
                { color: "Olive", image: "images/products/hb2-n3.jpg" },
                { color: "Brown", image: "images/products/hb2-n4.jpg" },
            ],
        },
        {
            id: 76,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/hb2-m1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb2-m2.jpg" },
                { color: "Navy", image: "images/products/hb2-m3.jpg" },
                { color: "Olive", image: "images/products/hb2-m4.jpg" },
                { color: "Navy", image: "images/products/hb2-m5.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-m6.jpg" },
            ],
        },
        {
            id: 77,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3940,
            image: "images/products/hb2-l1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-l2.jpg" },
                { color: "Brown", image: "images/products/hb2-l3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-l4.jpg" },
            ],
        },
        {
            id: 78,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb2-k1.jpg",
            color: "navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb2-k2.jpg" },
                { color: "Brown", image: "images/products/hb2-k3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-k4.jpg" },
            ],
        },
        {
            id: 79,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3520,
            image: "images/products/hb2-j1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-j2.jpg" },
                { color: "Brown", image: "images/products/hb2-j3.jpg" },
                { color: "Burgundy", image: "images/products/hb2-j4.jpg" },
                { color: "Brown", image: "images/products/hb2-j5.jpg" },
                { color: "Navy", image: "images/products/hb2-j6.jpg" },
                { color: "Brown", image: "images/products/hb2-j7.jpg" }
            ],
        },
        {
            id: 80,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb2-i1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-i2.jpg" },
                { color: "Brown", image: "images/products/hb2-i3.jpg" },
                { color: "Navy", image: "images/products/hb2-i4.jpg" },
               
             
            ],
        },
        {
            id: 81,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3760,
            image: "images/products/hb2-h1.jpg",
            color: "",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb2-h2.jpg" },
                { color: "", image: "images/products/hb2-h3.jpg" },
                { color: "Brown", image: "images/products/hb2-h4.jpg" },
                { color: "Black", image: "images/products/hb2-h5.jpg" },
                { color: "Navy", image: "images/products/hb2-h6.jpg" },
                { color: "Brown", image: "images/products/hb2-h7.jpg" }
            ],
        },
        {
            id: 82,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2090,
            image: "images/products/hb2-g1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-g2.jpg" },
                { color: "Brown", image: "images/products/hb2-g3.jpg" },
            ],
        },
        {
            id: 83,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb2-f1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-f2.jpg" },
                { color: "Navy", image: "images/products/hb2-f3.jpg" },
                { color: "Black", image: "images/products/hb2-f4.jpg" },
                { color: "Olive", image: "images/products/hb2-f5.jpg" },
            ],
        },
        {
            id: 84,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3400,
            image: "images/products/hb2-e1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/hb2-e2.jpg" },
                { color: "Black", image: "images/products/hb2-e3.jpg" },
                { color: "Brown", image: "images/products/hb2-e4.jpg" },
            ],
        },
        {
            id: 85,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb2-d1.jpg",
            color: "",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-d2.jpg" },
                { color: "Navy", image: "images/products/hb2-d3.jpg" },
                { color: "Burgundy", image: "images/products/hb2-d4.jpg" },
                { color: "Navy", image: "images/products/hb2-d5.jpg" },
                { color: "", image: "images/products/hb2-d6.jpg" },
                { color: "Burgundy", image: "images/products/hb2-d7.jpg" },
                { color: "Olive", image: "images/products/hb2-d8.jpg" },
            ],
        },
        {
            id: 86,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2280,
            image: "images/products/hb2-c1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb2-c2.jpg" },
                { color: "Brown", image: "images/products/hb2-c3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-c4.jpg" },
                { color: "Navy", image: "images/products/hb2-c5.jpg" },
            ],
        },
         {
            id: 87,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/hb2-b1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-b2.jpg" },
                { color: "Burgundy", image: "images/products/hb2-b3.jpg" },
                { color: "Dark Brown", image: "images/products/hb2-b4.jpg" },
                { color: "Brown", image: "images/products/hb2-b5.jpg" },
                { color: "Navy", image: "images/products/hb2-b6.jpg" },
                { color: "Black", image: "images/products/hb2-b7.jpg" },
                { color: "Black", image: "images/products/hb2-b8.jpg" },
                { color: "Black", image: "images/products/hb2-b9.jpg" },
                { color: "Black", image: "images/products/hb2-b10.jpg" },
            ],
        },
         {
            id: 88,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1640,
            image: "images/products/hb2-a1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb2-a2.jpg" },
            ],
        },
         {
            id: 89,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3650,
            image: "images/products/hb3-z1.jpg",
            color: "",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb3-z2.jpg" },
                { color: "Navy", image: "images/products/hb3-z3.jpg" },
                { color: "Black", image: "images/products/hb3-z4.jpg" },
                { color: "Black", image: "images/products/hb3-z5.jpg" },
                { color: "Black", image: "images/products/hb3-z6.jpg" },
                { color: "Dark Brown", image: "images/products/hb3-z7.jpg" },
            ],
        },
         {
            id: 90,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3800,
            image: "images/products/hb3-y1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/hb3-y2.jpg" },
                { color: "Dark Brown", image: "images/products/hb3-y3.jpg" },
                { color: "Olive", image: "images/products/hb3-y4.jpg" },
                { color: "Brown", image: "images/products/hb3-y5.jpg" },
                { color: "Brown", image: "images/products/hb3-y6.jpg" },
            ],
        },
 {
            id: 91,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2560,
            image: "images/products/hb3-x1.jpg",
            color: "Burgundy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb3-x2.jpg" },
            ],
        },
        
         {
            id: 92,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb3-w1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb3-w2.jpg" },
                { color: "Dark Brown", image: "images/products/hb3-w3.jpg" },
                { color: "Burgundy", image: "images/products/hb3-w4.jpg" },
                { color: "Dark Brown", image: "images/products/hb3-w5.jpg" },
                { color: "Olive", image: "images/products/hb3-w6.jpg" },
                 { color: "Dark Brown", image: "images/products/hb3-w7.jpg" },
            ],
        },
        {
            id: 93,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1520,
            image: "images/products/hb3-v1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb3-v2.jpg" },
            ],
        },
        {
            id: 94,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/hb3-u1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb3-u2.jpg" },
                { color: "Black", image: "images/products/hb3-u3.jpg" },
                { color: "Olive", image: "images/products/hb3-u5.jpg" },
            ],
        },
        {
            id: 95,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2100,
            image: "images/products/hb3-t1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/hb3-t2.jpg" },
                { color: "Brown", image: "images/products/hb3-t3.jpg" },
            ],
        },
        {
            id: 96,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1540,
            image: "images/products/hb3-s1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/hb3-s2.jpg" },
                { color: "Brown",image: "images/products/hb3-s3.jpg" },
            ],
        },
        {
            id: 97,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3800,
            image: "images/products/hb3-r1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/hb3-r2.jpg" },
            ],
        },
        {
            id: 98,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 900,
            image: "images/products/hb3-q1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/hb3-q2.jpg" },
                { color: "Olive", image: "images/products/hb3-q3.jpg" },
            ],
        },

         {
            id: 99,
            name: "Exclusive Leather Back bag",
            category: "backpacks",
            price: 2600,
            image: "images/products/bb-z1.jpg",
            color: "Yellow",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/bb-z2.jpg" },
                { color: "Olive", image: "images/products/bb-z3.jpg" },
                { color: "Brown", image: "images/products/bb-z4.jpg" },
                { color: "Navy", image: "images/products/bb-z5.jpg" },
                
            ],
        },
         {
            id: 100,
            name: "Exclusive Leather Back bag",
            category: "backpacks",
            price: 6000,
            image: "images/products/bb-y1.jpg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 101,
            name: "Exclusive Leather Back bag",
            category: "backpacks",
            price: 4400,
            image: "images/products/bb-x1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/bb-x2.jpg" },
                { color: "Navy", image: "images/products/bb-x3.jpg" },
                { color: "Brown", image: "images/products/bb-x4.jpg" },
                { color: "Black", image: "images/products/bb-x5.jpg" },
                { color: "Black", image: "images/products/bb-x6.jpg" },
                { color: "Navy", image: "images/products/bb-x7.jpg" },
                { color: "Dark Brown", image: "images/products/bb-x8.jpg" },
                { color: "Burgundy", image: "images/products/bb-x10.jpg" },
                { color: "Brown", image: "images/products/bb-x11.jpg" },
               
            ],
        },
         {
            id: 102,
            name: "Exclusive Leather Hand bag",
            category: "backpacks",
            price: 2600,
            image: "images/products/bb-w1.jpg",
            color: "Yellow",
            colorGroup: "loafers",
            relatedColors: [
             { color: "Burgundy", image: "images/products/bb-w2.jpg" },
             { color: "Black", image: "images/products/bb-w3.jpg" },
             { color: "Navy", image: "images/products/bb-w4.jpg" },
             { color: "Brown", image: "images/products/bb-w5.jpg" },
            ],
        },
         {
            id: 103,
            name: "Exclusive Leather Hand bag",
            category: "backpacks",
            price: 2600,
            image: "images/products/bb-v1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/bb-v2.jpg" },
                { color: "Dark Brown", image: "images/products/bb-v3.jpg" },
                { color: "Dark Brown", image: "images/products/bb-v4.jpg" },
                { color: "Yellow", image: "images/products/bb-v5.jpg" },
            ],
        },

        
         {
            id: 104,
            name: "Exclusive Leather Hand bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/t-bg-b1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dark Brown", image: "images/products/t-bg-b2.jpg" },
                { color: "Navy", image: "images/products/t-bg-b3.jpg" },
            ],
        },
         {
            id: 105,
            name: "Exclusive Leather Hand bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/t-bg-c1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/t-bg-c2.jpg" },
            ],
        },

         {
            id: 106,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-z1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/sl-z2.jpg" },
                { color: "Olive", image: "images/products/sl-z3.jpg" },
                { color: "Navy", image: "images/products/sl-z4.jpg" },
                { color: "Black", image: "images/products/sl-z5.jpg" },
                { color: "Olive", image: "images/products/sl-z6.jpg" },
            ],
        },
       
 {
            id: 107,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-y1.jpg",
            color: "Olive",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/sl-y2.jpg" },
                { color: "Navy", image: "images/products/sl-y3.jpg" },
                { color: "Brown", image: "images/products/sl-y4.jpg" },
                { color: "Black", image: "images/products/sl-y5.jpg" },
                { color: "Burgundy", image: "images/products/sl-y6.jpg" },
            ],
        },
         {
            id: 108,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-x1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/sl-x2.jpg" },
                { color: "Brown", image: "images/products/sl-x3.jpg" },
                { color: "Olive", image: "images/products/sl-x4.jpg" },
            ],
        },
         {
            id: 109,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-w1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Black", image: "images/products/sl-w2.jpg" },
                { color: "Burgundy", image: "images/products/sl-w3.jpg" },
                { color: "Brown", image: "images/products/sl-w4.jpg" },
                { color: "Dark Brown", image: "images/products/sl-w5.jpg" },
            ],
        },
         {
            id: 110,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-v1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/sl-v2.jpg" },
                { color: "Navy", image: "images/products/sl-v3.jpg" },
            ],
        },
         {
            id: 111,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-u1.jpg",
            color: "Black",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/sl-u2.jpg" },
                { color: "Olive", image: "images/products/sl-u3.jpg" },
                { color: "Brown", image: "images/products/sl-u4.jpg" },
                { color: "Dark Brown", image: "images/products/sl-u5.jpg" },
            ],
        },
         {
            id: 112,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-t1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Burgundy", image: "images/products/sl-t2.jpg" },
                { color: "Navy", image: "images/products/sl-t3.jpg" },
                { color: "Navy", image: "images/products/sl-t4.jpg" },
                { color: "Brown", image: "images/products/sl-t5.jpg" },
                { color: "Black", image: "images/products/sl-t6.jpg" },
                { color: "Black", image: "images/products/sl-t7.jpg" },
            ],
        },
         {
            id: 113,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-s1.jpg",
            color: "Dark Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/sl-s2.jpg" },
                { color: "Burgundy", image: "images/products/sl-s3.jpg" },
                { color: "", image: "images/products/sl-s4.jpg" },
            ],
        },
         {
            id: 114,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-r1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Navy", image: "images/products/sl-r2.jpg" },
                { color: "Brown", image: "images/products/sl-r3.jpg" },
            ],
        },
         {
            id: 115,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-q1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/sl-q2.jpg" },
                { color: "Brown", image: "images/products/sl-q3.jpg" },
            ],
        },
         {
            id:116,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-p1.jpg",
            color: "Brown",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Brown", image: "images/products/sl-p2.jpg" },
            ],
        },
        {
            id: 117,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-o1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/sl-o2.jpg" },
            ],
        },
        {
            id: 118,
            name: "Exclusive Leather Hand bag",
            category: "sling-bags",
            price: 2600,
            image: "images/products/sl-n1.jpg",
            color: "Navy",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Olive", image: "images/products/sl-n2.jpg" },
                { color: "Brown", image: "images/products/sl-n3.jpg" },
                { color: "Brown", image: "images/products/sl-n4.jpg" },
            ],
        },
        {
            id: 119,
            name: "Attractive Leather Briefcase",
            category: "bc",
            price: 4400,
            image: "images/products/bc-a1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
                { color: "Burgundy", image: "images/products/bc-a2.jpg" },
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
         {
            id: 120,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
         {
            id: 121,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j2.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 122,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j3.jpg",
            color: "Brown",
            colorGroup: "briefcase",
    
        },
        {
            id: 123,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j4.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 124,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j5.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 125,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j6.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 126,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j7.png",
            color: "Brown",
            colorGroup: "briefcase",
        },
        {
            id: 127,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j8.png",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 128,
            name: "Attractive Leather Coat",
            category: "coat",
            price: 4400,
            image: "images/products/j9.png",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 129,
            name: "Attractive Leather Jacket",
            category: "coat",
            price: 4400,
            image: "images/products/j10.png",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 130,
            name: "Attractive Leather Coat",
            category: "coat",
            price: 4400,
            image: "images/products/j11.png",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
         {
            id: 131,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd1.png",
            color: "blue",
            colorGroup: "briefcase",
           
        },
         {
            id: 132,
            name: "Attractive Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd2.jpg",
            color: "blue",
            colorGroup: "briefcase",
            
        },{
            id: 133,
            name: " Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd3.jpg",
            color: "null",
            colorGroup: "briefcase",
            relatedColors: [
                { color: "null", image: "images/products/gd3s.jpg" },
             
            ]
        },
         
         {
            id: 134,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd4.jpg",
            color: "null",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
         {
            id: 135,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd5.jpg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
         {
            id: 136,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd6.jpg",
            color: "NULL",
            colorGroup: "briefcase",
            
        },
         {
            id: 137,
            name: "Attractive Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd7.jpg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
         {
            id: 138,
            name: " Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd8.jpg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 139,
            name: " Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd9.png",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 140,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd10.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 141,
            name: "Attractive Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd11.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 142,
            name: "Attractive Leather Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd12.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 143,
            name: "Attractive Travel Bags",
            category: "travel-bags",
            price: 4400,
            image: "images/products/gd13.jpg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 144,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd14.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 145,
            name: "Leather Slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/slp-a1.jpg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/slp-a2.jpg" },
             { color: "n", image: "images/products/slp-a4.jpg" },
            { color: "n", image: "images/products/slp-a5.png" },
              { color: "n", image: "images/products/slp-a6.jpg" },
             { color: "n", image: "images/products/slp-a3.jpg" }
            ]
        },
        {
            id: 146,
            name: "Leather Slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/slp-b1.jpg",
            color: "Brnown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/slp-b2.jpg" },
              { color: "n", image: "images/products/slp-b3.jpg" },
             { color: "n", image: "images/products/slp-b4.jpg" }
            ]
        },
        {
            id: 147,
            name: "Leather Slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/slp-c1.jpg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "m", image: "images/products/slp-c2.jpg" },
             { color: "n", image: "images/products/slp-c3.jpg" },
              { color: "n", image: "images/products/slp-c4.jpg" },
             { color: "n", image: "images/products/slp-c5.jpg" },
             { color: "n", image: "images/products/slp-c6.jpg" },
             { color: "n", image: "images/products/slp-c7.jpg" }

            
            ]
        },
        {
            id: 148,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd15.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 149,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd16.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 150,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd17.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 151,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd18.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 152,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd19.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 153,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd20.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 154,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd21.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 155,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd22.png",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/gd22a.png" },
              { color: "n", image: "images/products/gd22c.png" },
               { color: "n", image: "images/products/gd22b.png" }
            ]
        },
        {
            id: 156,
            name: "Attractive Travel Bags ",
            category: "travel-bags",            
            price: 4400,
            image: "images/products/gd23.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              //{ color: "Brown", image: "images/products/of-bg-s4.jpg" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 157,
            name: "Attractive Shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-a1.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe-a2.png" },
             { color: "Dark Brown", image: "images/products/shoe-a3.png" }
            ]
        },
        {
            id: 158,
            name: "Attractive Leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-b1.png",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-b2.png" },
               // { color: "Olive", image: "images/products/of-bg-s3.jpg" }
            ]
        },
        {
            id: 159,
            name: "Attractive Leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-c1.png",
            color: "Dark Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-c2.png" },
            ]
        },
        {
            id: 160,
            name: "Attractive Travel Bags ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-d1.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe-d2.png" },
             { color: "Black", image: "images/products/shoe-d3.png" }
            ]
        },
        {
            id: 161,
            name: "Attractive Leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-e1.png",
            color: "Dark Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-e2.png" }    
                ]
        },
        {
            id: 162,
            name: "Attractive Leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-f1.png",
            color: "Dark Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-f2.png" }
            ]
        },
        {
            id: 163,
            name: "Attractive leather shoes ",
            category: "shoe",            
            price: 4400,
            image: "images/products/shoe-g1.png",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe-g2.png" },
              { color: "Black", image: "images/products/shoe-g3.jpg" },
              { color: "Brown", image: "images/products/shoe-g4.jpg" },
              { color: "Black", image: "images/products/shoe-g6.jpg" },
              { color: "Black", image: "images/products/shoe-g7.jpg" },
              { color: "Brown", image: "images/products/shoe-g8.jpg" },
              { color: "Black", image: "images/products/shoe-g9.jpg" },
              { color: "Brown", image: "images/products/shoe-g10.jpg" },              


            ]
        },
        {
            id: 164,
            name: " leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-a1.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-a2.jpeg" },
              { color: "n", image: "images/products/wg-a3.jpeg" },
              { color: "n", image: "images/products/wg-a4.jpeg" }

            ]
        },
         {
            id: 165,
            name: "Attractive leather wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-b.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-b2.jpeg" }
            ]
        },
        {
            id: 166,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-c1.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-c2.jpeg" },
              { color: "n", image: "images/products/wg-c3.jpeg" }
            ]
        },
        {
            id: 167,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-d.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "b", image: "images/products/wg-d2.jpeg" }

            ]
        },
        {
            id: 167,
            name: "Attractive leather Wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-e.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-e2.jpeg" }

            ]
        },
        {
            id: 168,
            name: " leather Wallets",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-f1.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-f2.jpeg" },
              { color: "n", image: "images/products/wg-f3.jpeg" }
            ]
        },
        {
            id: 169,
            name: "Attractive leather Wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-g.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 170,
            name: "Attractive leather Wallet  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-i.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-i2.jpeg" },
              { color: "n", image: "images/products/wg-i3.jpeg" },
              { color: "n", image: "images/products/wg-i4.jpeg" }

            ]
        },
        {
            id: 171,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-j.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 172,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-k.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-k2.jpeg" },
              

            ]
        },
        {
            id: 173,
            name: "Attractive leather Wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-l.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/wg-l2.jpeg" }
             
            ]
        },
        {
            id: 174,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-m.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 175,
            name: " leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-n.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
        {
            id: 176,
            name: "Attractive leather Wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-o.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 177,
            name: "Attractive leather Wallets ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-p.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/wg-p2.jpeg" }

            ]
        },
        {
            id: 178,
            name: "Attractive leather wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-q.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
        },
        {
            id: 179,
            name: "Stylish leather Wallets  ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-r.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 180,
            name: "Stylish leather Wallets   ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-s.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
        },
        {
            id: 181,
            name: "Stylish leather Wallets   ",
            category: "wallets",            
            price: 4400,
            image: "images/products/wg-t.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
           
        },
         {
            id: 182,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-h1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe-h2.jpg" },
              { color: "Brown", image: "images/products/shoe-h3.jpg" },
              { color: "Brown", image: "images/products/shoe-h4.jpg" },
              { color: "Black", image: "images/products/shoe-h5.jpg" },
              { color: "Black", image: "images/products/shoe-h6.jpg" }              

            ]
        },
         {
            id: 183,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-i1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Cognac", image: "images/products/shoe-i2.jpg" },
              { color: "Brown", image: "images/products/shoe-i3.jpg" },
              { color: "White", image: "images/products/shoe-i4.jpg" },
              { color: "Navy", image: "images/products/shoe-i5.jpg" },
              { color: "Cognac", image: "images/products/shoe-i6.jpg" },
              { color: "Navy", image: "images/products/shoe-i7.jpg" }

            ]
        },
        {
            id: 184,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-j1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-j2.jpg" },
              { color: "Brown", image: "images/products/shoe-j3.jpg" },
              { color: "Black", image: "images/products/shoe-j4.jpg" },
              { color: "Dark Brown", image: "images/products/shoe-j5.jpg" },
              


            ]
        },
        {
            id: 185,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-k1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe-k2.jpg" },
              { color: "Brown", image: "images/products/shoe-k3.jpg" },
              { color: "Black", image: "images/products/shoe-k4.jpg" },
              { color: "Black", image: "images/products/shoe-k5.jpg" },
              { color: "Dark Brown", image: "images/products/shoe-k6.jpg" },
              { color: "Black", image: "images/products/shoe-k7.jpg" },
              { color: "Black", image: "images/products/shoe-k8.jpg" },
              { color: "Brown", image: "images/products/shoe-k9.jpg" },
               { color: "Black", image: "images/products/shoe-k10.jpg" },
            ]
        },
        {
            id: 186,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-l1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-l2.jpg" },
              { color: "Black", image: "images/products/shoe-l3.jpg" },
              { color: "Black", image: "images/products/shoe-l4.jpg" },
              { color: "Navy", image: "images/products/shoe-l5.jpg" },
              { color: "Black", image: "images/products/shoe-l6.jpg" },
              { color: "White", image: "images/products/shoe-l7.jpg" },             
              { color: "Black", image: "images/products/shoe-l8.jpg" },
              { color: "Black", image: "images/products/shoe-l9.jpg" },             

            ]
        },
        {
            id: 187,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe-m1.jpg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe-m2.jpg" },
              { color: "Dark Brown", image: "images/products/shoe-m3.jpg" },
              { color: "Black", image: "images/products/shoe-m4.jpg" },
              { color: "Brown", image: "images/products/shoe-m5.jpg" },
              { color: "Black", image: "images/products/shoe-m6.jpg" },
              { color: "Dark Brown", image: "images/products/shoe-m7.jpg" },
            ]
        },
        {
            id: 188,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe.jpg",
            color: "Brown",
            colorGroup: "briefcase",
        },
        {
            id: 189,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 3000,
            image: "images/products/shoe-1.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            
        },
        {
            id: 190,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 3000,
            image: "images/products/shoe-n1.jpg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-n2.jpg" },
              { color: "Brown", image: "images/products/shoe-n3.jpg" },
              { color: "Brown", image: "images/products/shoe-n4.jpg" },
              { color: "Brown", image: "images/products/shoe-n5.jpg" },
              { color: "Brown", image: "images/products/shoe-n6.jpg" },
              { color: "Brown", image: "images/products/shoe-n7.jpg" },
              { color: "Black", image: "images/products/shoe-n8.jpg" },

            ]
        },
         {
            id: 190,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 3000,
            image: "images/products/shoe-o.jpg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe-o2.jpg" },
              { color: "Brown", image: "images/products/shoe-o3.jpg" },
              { color: "Black", image: "images/products/shoe-o4.jpg" },
              { color: "Black", image: "images/products/shoe-o5.jpg" },
              { color: "Black", image: "images/products/shoe-o6.jpg" },

            ]
        },
         {
            id: 191,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr1.jpeg",
            color: "Brown",
            colorGroup: "loafers",
            
        },
         {
            id: 192,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr2.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n", image: "images/products/tr2a.jpeg" },
            ],
        },
         {
            id: 193,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr3.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "Dn", image: "images/products/tr3a.jpeg" },
            ],
        },
         {
            id: 194,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr4.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n", image: "images/products/tr4a.jpeg" },
            ],
        },
         {
            id: 195,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr5.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n", image: "images/products/tr5a.jpeg" },
            ],
        },
         {
            id: 196,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr6.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: " n", image: "images/products/tr6a.jpeg" },
            ],
        },
         {
            id: 197,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr7.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "nn", image: "images/products/tr7a.jpeg" },
            ],
        },
         {
            id: 198,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr8.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n n", image: "images/products/tr8a.jpeg" },
            ],
        },
         {
            id: 199,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr9.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n", image: "images/products/tr9a.jpeg" },
            ],
        },
         {
            id: 200,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr10.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n", image: "images/products/tr10a.jpeg" },
            ],
        },
         {
            id: 201,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr11.jpeg",
            color: "Brown",
            colorGroup: "loafers",
           
        },
         {
            id: 202,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr12.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: " n", image: "images/products/tr12a.jpeg" },
            ],
        },
         {
            id: 203,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr13.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: " n", image: "images/products/tr13a.jpeg" },
            ],
        },
         {
            id: 204,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr14.jpeg",
            color: "n",
            colorGroup: "loafers",
            relatedColors: [
                { color: "n ", image: "images/products/tr14a.jpeg" },
                { color: "n ", image: "images/products/tr14b.jpeg" },
                { color: "wn", image: "images/products/tr14c.jpeg" },

            ],
        },
         {
            id: 205,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/tr15.jpeg",
            color: "Brown",
            colorGroup: "loafers",
           
        },
         {
            id: 206,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/td1.jpeg",
            color: "Brown",
            colorGroup: "loafers",
           
        },
         {
            id: 207,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/td2.jpeg",
            color: "Brown",
            colorGroup: "loafers",
           
        },
         {
            id: 208,
            name: "Exclusive Leather Trolley bag",
            category: "trolley-bags",
            price: 2600,
            image: "images/products/td3.jpeg",
            color: "Brown",
            colorGroup: "loafers",
           
        },
         {
            id: 209,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe1.jpeg",
            color: "Navy",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe1b.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe1c.jpeg" },
              { color: "Brown", image: "images/products/shoe1d.jpeg" },
              { color: "Brown", image: "images/products/shoe1e.jpeg" },
              { color: "Black", image: "images/products/shoe1f.jpeg" },          
            ]
        },
          {
            id: 210,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe2a.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe2b.jpeg" },
              { color: "Brown", image: "images/products/shoe2c.jpeg" },         
            ]
        },
          {
            id: 211,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe3a.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe3b.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe3c.jpeg" },        
            ]
        },
          {
            id: 212,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe4a.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Brown", image: "images/products/shoe4b.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe4c.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe4d.jpeg" },         
            ]
        },
          {
            id: 213,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe5a.jpeg",
            color: "Navy",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe5b.jpeg" },
              { color: "Brown", image: "images/products/shoe5c.jpeg" },
              { color: "n", image: "images/products/shoe5d.jpeg" },       
            ]
        },
          {
            id: 214,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe6a.jpeg",
            color: "Burgundy",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe6b.jpeg" },
              { color: "Brown", image: "images/products/shoe6c.jpeg" },        
            ]
        },
          {
            id: 215,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe7a.jpeg",
            color: "Navy",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe7b.jpeg" },
              { color: "Burgundy", image: "images/products/shoe7c.jpeg" },
              { color: "Navy", image: "images/products/shoe7d.jpeg" },
              { color: "Olive", image: "images/products/shoe7e.jpeg" },
            ]
        },
          {
            id: 216,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe8a.jpeg",
            color: "Navy",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe8b.jpeg" },
              { color: "Brown", image: "images/products/shoe8c.jpeg" },        
            ]
        },
          {
            id: 217,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe9a.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe9b.jpeg" },         
            ]
        },
          {
            id: 218,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe10a.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe10b.jpeg" },        
            ]
        },
          {
            id: 219,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe11a.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Black", image: "images/products/shoe11b.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe11c.jpeg" },
                   ]
        },
          {
            id: 220,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe12a.jpeg",
            color: "Brown",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe12b.jpeg" },
              { color: "Black", image: "images/products/shoe12c.jpeg" },
              { color: "Black", image: "images/products/shoe12d.jpeg" },          
            ]
        },
          {
            id: 221,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shoe13.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shoe13b.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe13c.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe13d.jpeg" },
              { color: "Black", image: "images/products/shoe13e.jpeg" },
              { color: "Dark Brown", image: "images/products/shoe13f.jpeg" },          
            ]
        },
          {
            id: 222,
            name: "Attractive leather Slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs1.jpeg",
            color: "Black",
            colorGroup: "briefcase",           
        },
        {
            id: 223,
            name: "Attractive leather slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs2.jpeg",
            color: "Black",
            colorGroup: "briefcase",           
        },
         {
            id: 224,
            name: "Attractive leather slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs3.jpeg",
            color: "Black",
            colorGroup: "briefcase",           
        },
         {
            id: 225,
            name: "Attractive leather slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs4.jpeg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 226,
            name: "Attractive leather slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs5.jpeg",
            color: "n",
            colorGroup: "briefcase",  
                  
        },
        {
            id: 227,
            name: "Attractive leather slippers ",
            category: "shoes",            
            price: 4400,
            image: "images/products/gs6.jpeg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 228,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k1.png",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
         {
            id: 229,
            name: " leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k2.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
         {
            id: 230,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k3.png",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 231,
            name: " leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k5.png",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 233,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k4.png",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 234,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k6.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 235,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k7.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 236,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k8.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 237,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k9.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 238,
            name: "Attractive leather Keychains ",
            category: "key",            
            price: 4400,
            image: "images/products/k10.jpg",
            color: "n",
            colorGroup: "briefcase",  
                    
        },
        {
            id: 239,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shg1.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shg1b.jpeg" },
              { color: "Dark Brown", image: "images/products/shg1c.jpeg" },
              { color: "Dark Brown", image: "images/products/shg1a.jpeg" },
                    
            ]
        },
         {
            id: 240,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shg3.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/shg3b.jpeg" },
              { color: "Dark Brown", image: "images/products/shg3c.jpeg" },
              { color: "Dark Brown", image: "images/products/shg3a.jpeg" },
                    
            ]
        },
         {
            id: 241,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/shg2.jpeg",
            color: "Black",
            colorGroup: "briefcase",
        },
         {
            id: 242,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/sh1.jpeg",
            color: "Black",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/sh2.jpeg" },
              { color: "Dark Brown", image: "images/products/sh3.jpeg" },
              { color: "Dark Brown", image: "images/products/sh4.jpeg" },
                    
            ]
        },
         {
            id: 243,
            name: "Attractive leather Briefcase ",
            category: "bc",            
            price: 4400,
            image: "images/products/case.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
              { color: "n", image: "images/products/case1.jpeg" },
              { color: "n", image: "images/products/case2.jpeg" },
                    
            ]
        },
         {
            id: 244,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2450,
            image: "images/products/gb1.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 245,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2300,
            image: "images/products/gb2.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 246,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1900,
            image: "images/products/gb3.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 247,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3600,
            image: "images/products/gb4.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 248,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2300,
            image: "images/products/gb5.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 249,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/gb6.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 250,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 4100,
            image: "images/products/gb7.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 251,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3800,
            image: "images/products/gb8.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 252,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1900,
            image: "images/products/gb9.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 253,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/gb10.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 254,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/gb11.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 255,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/gb12.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 256,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 4000,
            image: "images/products/gb13.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 257,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3700,
            image: "images/products/gb14.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 258,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3900,
            image: "images/products/gb15.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 259,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/gb16.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 260,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/gb17.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 261,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/gb18.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 262,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2450,
            image: "images/products/gb19.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 263,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/gb20.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 264,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3600,
            image: "images/products/gb21.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 265,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/gb22.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 266,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/gb23.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 267,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/gb24.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 268,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3300,
            image: "images/products/gb25.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 269,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1300,
            image: "images/products/gb26.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 270,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1180,
            image: "images/products/gb27.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 271,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2250,
            image: "images/products/gb28.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 272,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/gb29.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 273,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2750,
            image: "images/products/gb30.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 274,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/gb31.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 275,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1900,
            image: "images/products/gb32.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 276,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb33.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 277,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb34.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 278,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1600,
            image: "images/products/gb35.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 279,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb36.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 280,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2800,
            image: "images/products/gb37.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 281,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2850,
            image: "images/products/gb38.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 282,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3200,
            image: "images/products/gb39.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 283,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2300,
            image: "images/products/gb40.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 284,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2000,
            image: "images/products/gb41.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 285,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2500,
            image: "images/products/gb42.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 286,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2400,
            image: "images/products/gb43.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 287,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1800,
            image: "images/products/gb44.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 288,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1700,
            image: "images/products/gb45.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 289,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1800,
            image: "images/products/gb46.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 290,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1600,
            image: "images/products/gb47.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 291,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2700,
            image: "images/products/gb48.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 292,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1700,
            image: "images/products/gb49.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 293,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb50.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 294,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb51.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 295,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1700,
            image: "images/products/gb52.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 296,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1600,
            image: "images/products/gb53.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 297,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2560,
            image: "images/products/gb54.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 298,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 2600,
            image: "images/products/gb55.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 299,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1500,
            image: "images/products/gb56.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 300,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 1500,
            image: "images/products/gb57.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 301,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/gb58.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 302,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3100,
            image: "images/products/gb59.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 303,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3000,
            image: "images/products/gb60.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 304,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3400,
            image: "images/products/gb61.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 305,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3450,
            image: "images/products/gb62.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
         {
            id: 306,
            name: "Exclusive Leather Hand bag",
            category: "handbags",
            price: 3500,
            image: "images/products/gb63.jpeg",
            color: "Brown",
            colorGroup: "loafers",
        },
        {
            id: 307,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1.jpeg" },               
              { color: "n", image: "images/products/b2.jpeg" },
              { color: "n", image: "images/products/b3.jpeg" },
              { color: "n", image: "images/products/b4.jpeg" },
              { color: "n", image: "images/products/b5.jpeg" },
              { color: "n", image: "images/products/b6.jpeg" },
               { color: "n", image: "images/products/b7.jpeg" },
              { color: "n", image: "images/products/b8.jpeg" },
              { color: "n", image: "images/products/b9.jpeg" },
              { color: "n", image: "images/products/b10.jpeg" },
              { color: "n", image: "images/products/b11.jpeg" },       
             { color: " n", image: "images/products/b12.jpeg" },             
            ]
        },
        {
            id: 308,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt2.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: " n", image: "images/products/b1a.jpeg" },               
              { color: " n", image: "images/products/b2a.jpeg" },
              { color: " n", image: "images/products/b3a.jpeg" },
              { color: " n", image: "images/products/b4a.jpeg" },
              { color: "n", image: "images/products/b5a.jpeg" },
              { color: " n", image: "images/products/b6a.jpeg" },
               { color: " n", image: "images/products/b7a.jpeg" },
              { color: " n", image: "images/products/b8a.jpeg" },
                      
            ]
        },
        {
            id: 309,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt3.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1b.jpeg" },               
              { color: " n", image: "images/products/b2b.jpeg" },
              { color: "n", image: "images/products/b3b.jpeg" },
              { color: " n", image: "images/products/b4b.jpeg" },
              { color: "n", image: "images/products/b5b.jpeg" },
             
            ]
        },
        {
            id: 310,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt4.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1c.jpeg" },               
              { color: "n", image: "images/products/b2c.jpeg" },
              { color: "n", image: "images/products/b3c.jpeg" },
              { color: "n", image: "images/products/b4c.jpeg" },
              { color: "n", image: "images/products/b5c.jpeg" },
              { color: "n", image: "images/products/b6c.jpeg" },
               { color: "n", image: "images/products/b7c.jpeg" },
              { color: "n", image: "images/products/b8c.jpeg" },
                      
            ]
        },
        {
            id: 311,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt5.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1d.jpeg" },               
              { color: "n", image: "images/products/b2d.jpeg" },
              { color: "n", image: "images/products/b3d.jpeg" },
              { color: "n", image: "images/products/b4d.jpeg" },
              { color: "n", image: "images/products/b5d.jpeg" },
              { color: "n", image: "images/products/b6d.jpeg" },
              
            ]
        },
        {
            id: 312,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt5.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1e.jpeg" },               
              { color: "n", image: "images/products/b2e.jpeg" },
              { color: "n", image: "images/products/b3e.jpeg" },
              { color: "n", image: "images/products/b4e.jpeg" },
              { color: "n", image: "images/products/b5e.jpeg" },
              { color: "n", image: "images/products/b6e.jpeg" },
               { color: "n", image: "images/products/b7e.jpeg" },
                      
            ]
        },
        {
            id: 313,
            name: "Attractive leather Belts ",
            category: "belts",            
            price: 4400,
            image: "images/products/belt6.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: "n", image: "images/products/b1f.jpeg" },               
              { color: "n", image: "images/products/b2f.jpeg" },
              { color: "n", image: "images/products/b3f.jpeg" },
              { color: "n", image: "images/products/b6f.jpeg" },
               { color: "n", image: "images/products/b7f.jpeg" },
              { color: "n", image: "images/products/b8f.jpeg" },
                      
            ]
        },
        {
            id: 314,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/sho2.jpeg",
            color: "Dark Brown",
            colorGroup: "shoes",
            relatedColors: [
              { color: "Black", image: "images/products/sho1.jpeg" },
              { color: "Brown", image: "images/products/sho3.jpeg" },         
              { color: "Cognac", image: "images/products/sho4.jpeg" },         
              { color: "Black", image: "images/products/sho5.jpeg" },         
                      
            ]
        },
        {
            id: 315,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/sho1a.jpeg",
            color: "Dark Brown",
            colorGroup: "shoes",
            relatedColors: [
              { color: "Dark Brown", image: "images/products/sho1b.jpeg" },
              { color: "Brown", image: "images/products/sho1c.jpeg" },         
             
            ]
        },
        {
            id: 316,
            name: "Attractive leather shoes ",
            category: "shoes",            
            price: 4400,
            image: "images/products/sho2a.jpeg",
            color: "Brown",
            colorGroup: "shoes",
            relatedColors: [
              { color: "Brown", image: "images/products/sho2b.jpeg" },
              { color: "Black", image: "images/products/sho2c.jpeg" },         
              { color: "Black", image: "images/products/sho2d.jpeg" },         
                      
            ]
        },
         {
            id: 317,
            name: "Attractive leather Briefcase ",
            category: "bc",            
            price: 4400,
            image: "images/products/suit1.jpeg",
            color: "n",
            colorGroup: "briefcase",
            relatedColors: [
               { color: " n", image: "images/products/suit1a.jpeg" },               
              { color: " n", image: "images/products/suit1b.jpeg" },
              { color: " n", image: "images/products/suit1c.jpeg" },
              { color: " n", image: "images/products/suit1d.jpeg" },
              { color: "n", image: "images/products/suit1e.jpeg" },
              { color: " n", image: "images/products/suit1f.jpeg" },
               { color: " n", image: "images/products/suit1g.jpeg" },
                      
            ]
        },

    ];
    
    const productsContainer = document.getElementById('products-container');
    const categoryTabs = document.querySelectorAll('.category-tabs a');
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    document.body.appendChild(modal);
    
    // Display all products initially
    displayProducts(products);
    
    // Category filter functionality
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('href').substring(1);
            
            if (category === 'all') {
                displayProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === category);
                displayProducts(filteredProducts);
            }
        });
    });
    
    // Function to display products
    function displayProducts(productsToDisplay) {
        productsContainer.innerHTML = '';
        
        if (productsToDisplay.length === 0) {
            productsContainer.innerHTML = '<p class="no-products">No products found in this category.</p>';
            return;
        }
        
        // Create a row container
        let rowContainer = document.createElement('div');
        rowContainer.className = 'products-grid';
        
        productsToDisplay.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            // Create color options
            let colorOptions = '';
            if (product.relatedColors && product.relatedColors.length > 0) {
                colorOptions = `<div class="color-options">
                    ${product.relatedColors.map(color => 
                        `<span class="color-dot" 
                              style="background-color: ${getColorValue(color.color)}" 
                              title="${color.color}"
                              data-product-id="${product.id}"
                              data-color="${color.color}"
                              data-image="${color.image}"></span>`
                    ).join('')}
                    <span class="color-dot active" 
                          style="background-color: ${getColorValue(product.color)}" 
                          title="${product.color}"
                          data-product-id="${product.id}"
                          data-color="${product.color}"
                          data-image="${product.image}"></span>
                </div>`;
            }
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" data-id="${product.id}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    
                    ${colorOptions}
                    <div class="enquiry-buttons">
                        <a href="https://wa.me/919840225411?text=I'm%20interested%20in%20your%20product%20${encodeURIComponent(product.name)}%20(Color:%20${encodeURIComponent(product.color)})%20(SG%20Leather%20Shop)%20-%20Price:%20$${product.price.toFixed(2)}%0AProduct%20Link:%20${encodeURIComponent(window.location.origin + window.location.pathname + '?product=' + product.id)}" 
                           class="btn whatsapp-btn" target="_blank">
                           <i class="fab fa-whatsapp"></i> Inquire (1)
                        </a>
                        <a href="https://wa.me/919840445411?text=I'm%20interested%20in%20your%20product%20${encodeURIComponent(product.name)}%20(Color:%20${encodeURIComponent(product.color)})%20(SG%20Leather%20Shop)%20-%20Price:%20$${product.price.toFixed(2)}%0AProduct%20Link:%20${encodeURIComponent(window.location.origin + window.location.pathname + '?product=' + product.id)}" 
                           class="btn whatsapp-btn secondary" target="_blank">
                           <i class="fab fa-whatsapp"></i> Inquire (2)
                        </a>
                    </div>
                </div>
            `;
            
            // Add click event to show modal
            productCard.querySelector('.product-image img').addEventListener('click', () => {
                showProductModal(product);
            });
            
            // Add color switch functionality
            if (product.relatedColors && product.relatedColors.length > 0) {
                productCard.querySelectorAll('.color-dot').forEach(dot => {
                    dot.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const color = this.getAttribute('data-color');
                        const image = this.getAttribute('data-image');
                        const productId = this.getAttribute('data-product-id');
                        
                        // Update the product image
                        const card = this.closest('.product-card');
                        card.querySelector('.product-image img').src = image;
                        
                        // Update active color dot
                        card.querySelectorAll('.color-dot').forEach(d => {
                            d.classList.remove('active');
                        });
                        this.classList.add('active');
                        
                        // Update WhatsApp links with new color
                        const whatsappBtns = card.querySelectorAll('.whatsapp-btn');
                        whatsappBtns.forEach(btn => {
                            const newHref = btn.href.replace(
                                /%20\(Color:%20[^%]+\)/, 
                                `%20(Color:%20${encodeURIComponent(color)})`
                            );
                            btn.href = newHref;
                        });
                    });
                });
            }
            
            // Add to container
            productsContainer.appendChild(productCard);
        });
    }
    
    // Function to show product modal
    function showProductModal(product) {
        // Create color options for modal
        let colorOptions = '';
        if (product.relatedColors && product.relatedColors.length > 0) {
            colorOptions = `<div class="color-options">
                <strong>Colors:</strong>
                ${product.relatedColors.map(color => 
                    `<span class="color-dot" 
                          style="background-color: ${getColorValue(color.color)}" 
                          title="${color.color}"
                          data-color="${color.color}"
                          data-image="${color.image}"></span>`
                ).join('')}
                <span class="color-dot active" 
                      style="background-color: ${getColorValue(product.color)}" 
                      title="${product.color}"
                      data-color="${product.color}"
                      data-image="${product.image}"></span>
            </div>`;
        }
        
        // Create size options if available
        let sizeOptions = '';
        if (product.sizes) {
            sizeOptions = `<div class="modal-options">
                <strong>Sizes:</strong> ${product.sizes.join(', ')}
            </div>`;
        }
        
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <h2>${product.name}</h2>
                    
                    ${colorOptions}
                    ${sizeOptions}
                    <div class="enquiry-buttons">
                        <a href="https://wa.me/919840225411?text=I'm%20interested%20in%20your%20product%20${encodeURIComponent(product.name)}%20(Color:%20${encodeURIComponent(product.color)})%20(SG%20Leather%20Shop)%20-%20Price:%20$${product.price.toFixed(2)}%0AProduct%20Link:%20${encodeURIComponent(window.location.origin + window.location.pathname + '?product=' + product.id)}" 
                           class="btn whatsapp-btn" target="_blank">
                           <i class="fab fa-whatsapp"></i> Inquire (1)
                        </a>
                        <a href="https://wa.me/919840445411?text=I'm%20interested%20in%20your%20product%20${encodeURIComponent(product.name)}%20(Color:%20${encodeURIComponent(product.color)})%20(SG%20Leather%20Shop)%20-%20Price:%20$${product.price.toFixed(2)}%0AProduct%20Link:%20${encodeURIComponent(window.location.origin + window.location.pathname + '?product=' + product.id)}" 
                           class="btn whatsapp-btn secondary" target="_blank">
                           <i class="fab fa-whatsapp"></i> Inquire (2)
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
        
        // Add color switch functionality to modal
        if (product.relatedColors && product.relatedColors.length > 0) {
            modal.querySelectorAll('.color-dot').forEach(dot => {
                dot.addEventListener('click', function() {
                    const color = this.getAttribute('data-color');
                    const image = this.getAttribute('data-image');
                    
                    // Update the modal image
                    modal.querySelector('.modal-image img').src = image;
                    
                    // Update active color dot
                    modal.querySelectorAll('.color-dot').forEach(d => {
                        d.classList.remove('active');
                    });
                    this.classList.add('active');
                    
                    // Update WhatsApp links with new color
                    const whatsappBtns = modal.querySelectorAll('.whatsapp-btn');
                    whatsappBtns.forEach(btn => {
                        const newHref = btn.href.replace(
                            /%20\(Color:%20[^%]+\)/, 
                            `%20(Color:%20${encodeURIComponent(color)})`
                        );
                        btn.href = newHref;
                    });
                });
            });
        }
        
        // Close modal when clicking X
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    
    // Helper function to get color values
    function getColorValue(colorName) {
        const colorMap = {
            'Black': '#000000',
            'Brown': '#8B4513',
            'Tan': '#D2B48C',
            'Dark Brown': '#654321',
            'Burgundy': '#800020',
            'Chestnut': '#954535',
            'Charcoal': '#36454F',
            'Olive': '#808000',
            'Cognac': '#9A463D',
            'Navy': '#000080',
            'Black/Brown': 'linear-gradient(to right, #000000 50%, #8B4513 50%)',
            'Brown/Black': 'linear-gradient(to right, #8B4513 50%, #000000 50%)'
        };
        return colorMap[colorName] || '#CCCCCC';
    }
    
    // Check for hash in URL to filter products on page load
    const hash = window.location.hash;
    if (hash) {
        const categoryTab = document.querySelector(`.category-tabs a[href="${hash}"]`);
        if (categoryTab) {
            categoryTab.click();
        }
    }
    
    // Check for product ID in URL to show modal
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('product');
    if (productId) {
        const product = products.find(p => p.id == productId);
        if (product) {
            showProductModal(product);
        }
    }
});
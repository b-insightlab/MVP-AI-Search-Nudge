export const userBehaviorProfiles = {
  "USER_001": {
    "person_id": "USER_001",
    "total_items_purchased": 77,
    "total_unique_orders": 41,
    "date_range": "2026-02-01 to 2026-07-28",
    "purchased_categories_count": 4,
    "purchased_categories": [
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Groceries & Staples",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 5,
    "never_touched_categories": [
      "Bakery",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 16,
        "avg_days_between_orders": 11.4
      },
      "Fruits & Vegetables": {
        "total_orders": 21,
        "avg_days_between_orders": 8.1
      },
      "Groceries & Staples": {
        "total_orders": 18,
        "avg_days_between_orders": 10.0
      },
      "Snacks & Beverages": {
        "total_orders": 12,
        "avg_days_between_orders": 14.5
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-07-22",
        "days_since_last_order": 11,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-15",
        "days_since_last_order": 18,
        "status": "Occasional Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-22",
        "days_since_last_order": 11,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10001",
        "person_id": "USER_001",
        "order_date": "2026-02-01",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10002",
        "person_id": "USER_001",
        "order_date": "2026-02-04",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10002",
        "person_id": "USER_001",
        "order_date": "2026-02-04",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10002",
        "person_id": "USER_001",
        "order_date": "2026-02-04",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10003",
        "person_id": "USER_001",
        "order_date": "2026-02-08",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10003",
        "person_id": "USER_001",
        "order_date": "2026-02-08",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10003",
        "person_id": "USER_001",
        "order_date": "2026-02-08",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10004",
        "person_id": "USER_001",
        "order_date": "2026-02-12",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10004",
        "person_id": "USER_001",
        "order_date": "2026-02-12",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10005",
        "person_id": "USER_001",
        "order_date": "2026-02-15",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10005",
        "person_id": "USER_001",
        "order_date": "2026-02-15",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10006",
        "person_id": "USER_001",
        "order_date": "2026-02-19",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10006",
        "person_id": "USER_001",
        "order_date": "2026-02-19",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10007",
        "person_id": "USER_001",
        "order_date": "2026-02-24",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10007",
        "person_id": "USER_001",
        "order_date": "2026-02-24",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10008",
        "person_id": "USER_001",
        "order_date": "2026-03-02",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10008",
        "person_id": "USER_001",
        "order_date": "2026-03-02",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10009",
        "person_id": "USER_001",
        "order_date": "2026-03-07",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10010",
        "person_id": "USER_001",
        "order_date": "2026-03-13",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10010",
        "person_id": "USER_001",
        "order_date": "2026-03-13",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10011",
        "person_id": "USER_001",
        "order_date": "2026-03-18",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10011",
        "person_id": "USER_001",
        "order_date": "2026-03-18",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10011",
        "person_id": "USER_001",
        "order_date": "2026-03-18",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10012",
        "person_id": "USER_001",
        "order_date": "2026-03-22",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10012",
        "person_id": "USER_001",
        "order_date": "2026-03-22",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10012",
        "person_id": "USER_001",
        "order_date": "2026-03-22",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10013",
        "person_id": "USER_001",
        "order_date": "2026-03-27",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10013",
        "person_id": "USER_001",
        "order_date": "2026-03-27",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10013",
        "person_id": "USER_001",
        "order_date": "2026-03-27",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10014",
        "person_id": "USER_001",
        "order_date": "2026-03-31",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10014",
        "person_id": "USER_001",
        "order_date": "2026-03-31",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10015",
        "person_id": "USER_001",
        "order_date": "2026-04-04",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10016",
        "person_id": "USER_001",
        "order_date": "2026-04-10",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10017",
        "person_id": "USER_001",
        "order_date": "2026-04-14",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10017",
        "person_id": "USER_001",
        "order_date": "2026-04-14",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10018",
        "person_id": "USER_001",
        "order_date": "2026-04-19",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10018",
        "person_id": "USER_001",
        "order_date": "2026-04-19",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10019",
        "person_id": "USER_001",
        "order_date": "2026-04-23",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10020",
        "person_id": "USER_001",
        "order_date": "2026-04-26",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10021",
        "person_id": "USER_001",
        "order_date": "2026-05-01",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10021",
        "person_id": "USER_001",
        "order_date": "2026-05-01",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10021",
        "person_id": "USER_001",
        "order_date": "2026-05-01",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10022",
        "person_id": "USER_001",
        "order_date": "2026-05-07",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10022",
        "person_id": "USER_001",
        "order_date": "2026-05-07",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10023",
        "person_id": "USER_001",
        "order_date": "2026-05-11",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10024",
        "person_id": "USER_001",
        "order_date": "2026-05-15",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10024",
        "person_id": "USER_001",
        "order_date": "2026-05-15",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10025",
        "person_id": "USER_001",
        "order_date": "2026-05-18",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10026",
        "person_id": "USER_001",
        "order_date": "2026-05-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10027",
        "person_id": "USER_001",
        "order_date": "2026-05-30",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10027",
        "person_id": "USER_001",
        "order_date": "2026-05-30",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10028",
        "person_id": "USER_001",
        "order_date": "2026-06-03",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10029",
        "person_id": "USER_001",
        "order_date": "2026-06-08",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10030",
        "person_id": "USER_001",
        "order_date": "2026-06-11",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10030",
        "person_id": "USER_001",
        "order_date": "2026-06-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10030",
        "person_id": "USER_001",
        "order_date": "2026-06-11",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10031",
        "person_id": "USER_001",
        "order_date": "2026-06-14",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10031",
        "person_id": "USER_001",
        "order_date": "2026-06-14",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10032",
        "person_id": "USER_001",
        "order_date": "2026-06-19",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10032",
        "person_id": "USER_001",
        "order_date": "2026-06-19",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10033",
        "person_id": "USER_001",
        "order_date": "2026-06-22",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10034",
        "person_id": "USER_001",
        "order_date": "2026-06-27",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10035",
        "person_id": "USER_001",
        "order_date": "2026-07-03",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10035",
        "person_id": "USER_001",
        "order_date": "2026-07-03",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10035",
        "person_id": "USER_001",
        "order_date": "2026-07-03",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10036",
        "person_id": "USER_001",
        "order_date": "2026-07-06",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10036",
        "person_id": "USER_001",
        "order_date": "2026-07-06",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10036",
        "person_id": "USER_001",
        "order_date": "2026-07-06",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10037",
        "person_id": "USER_001",
        "order_date": "2026-07-12",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10037",
        "person_id": "USER_001",
        "order_date": "2026-07-12",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10038",
        "person_id": "USER_001",
        "order_date": "2026-07-15",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10039",
        "person_id": "USER_001",
        "order_date": "2026-07-18",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10039",
        "person_id": "USER_001",
        "order_date": "2026-07-18",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10040",
        "person_id": "USER_001",
        "order_date": "2026-07-22",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10040",
        "person_id": "USER_001",
        "order_date": "2026-07-22",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10040",
        "person_id": "USER_001",
        "order_date": "2026-07-22",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10041",
        "person_id": "USER_001",
        "order_date": "2026-07-28",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      }
    ]
  },
  "USER_002": {
    "person_id": "USER_002",
    "total_items_purchased": 106,
    "total_unique_orders": 54,
    "date_range": "2026-02-02 to 2026-07-28",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Dairy & Milk",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Groceries & Staples",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 18,
        "avg_days_between_orders": 10.4
      },
      "Dairy & Milk": {
        "total_orders": 30,
        "avg_days_between_orders": 5.7
      },
      "Snacks & Beverages": {
        "total_orders": 38,
        "avg_days_between_orders": 4.6
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-18",
        "days_since_last_order": 15,
        "status": "Occasional Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-23",
        "days_since_last_order": 10,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10042",
        "person_id": "USER_002",
        "order_date": "2026-02-02",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10042",
        "person_id": "USER_002",
        "order_date": "2026-02-02",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10042",
        "person_id": "USER_002",
        "order_date": "2026-02-02",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10043",
        "person_id": "USER_002",
        "order_date": "2026-02-05",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10043",
        "person_id": "USER_002",
        "order_date": "2026-02-05",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10044",
        "person_id": "USER_002",
        "order_date": "2026-02-07",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10045",
        "person_id": "USER_002",
        "order_date": "2026-02-09",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10046",
        "person_id": "USER_002",
        "order_date": "2026-02-11",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10046",
        "person_id": "USER_002",
        "order_date": "2026-02-11",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10047",
        "person_id": "USER_002",
        "order_date": "2026-02-14",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10047",
        "person_id": "USER_002",
        "order_date": "2026-02-14",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10048",
        "person_id": "USER_002",
        "order_date": "2026-02-18",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10048",
        "person_id": "USER_002",
        "order_date": "2026-02-18",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10048",
        "person_id": "USER_002",
        "order_date": "2026-02-18",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10049",
        "person_id": "USER_002",
        "order_date": "2026-02-21",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10049",
        "person_id": "USER_002",
        "order_date": "2026-02-21",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10050",
        "person_id": "USER_002",
        "order_date": "2026-02-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10050",
        "person_id": "USER_002",
        "order_date": "2026-02-24",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10050",
        "person_id": "USER_002",
        "order_date": "2026-02-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10051",
        "person_id": "USER_002",
        "order_date": "2026-02-26",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10051",
        "person_id": "USER_002",
        "order_date": "2026-02-26",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10052",
        "person_id": "USER_002",
        "order_date": "2026-03-03",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10053",
        "person_id": "USER_002",
        "order_date": "2026-03-05",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10053",
        "person_id": "USER_002",
        "order_date": "2026-03-05",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10054",
        "person_id": "USER_002",
        "order_date": "2026-03-10",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10055",
        "person_id": "USER_002",
        "order_date": "2026-03-13",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10055",
        "person_id": "USER_002",
        "order_date": "2026-03-13",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10055",
        "person_id": "USER_002",
        "order_date": "2026-03-13",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10056",
        "person_id": "USER_002",
        "order_date": "2026-03-16",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10056",
        "person_id": "USER_002",
        "order_date": "2026-03-16",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10057",
        "person_id": "USER_002",
        "order_date": "2026-03-19",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10057",
        "person_id": "USER_002",
        "order_date": "2026-03-19",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10058",
        "person_id": "USER_002",
        "order_date": "2026-03-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10058",
        "person_id": "USER_002",
        "order_date": "2026-03-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10058",
        "person_id": "USER_002",
        "order_date": "2026-03-24",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10059",
        "person_id": "USER_002",
        "order_date": "2026-03-27",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10059",
        "person_id": "USER_002",
        "order_date": "2026-03-27",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10059",
        "person_id": "USER_002",
        "order_date": "2026-03-27",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10060",
        "person_id": "USER_002",
        "order_date": "2026-03-30",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10060",
        "person_id": "USER_002",
        "order_date": "2026-03-30",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10061",
        "person_id": "USER_002",
        "order_date": "2026-04-01",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10061",
        "person_id": "USER_002",
        "order_date": "2026-04-01",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10062",
        "person_id": "USER_002",
        "order_date": "2026-04-04",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10063",
        "person_id": "USER_002",
        "order_date": "2026-04-09",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10063",
        "person_id": "USER_002",
        "order_date": "2026-04-09",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10063",
        "person_id": "USER_002",
        "order_date": "2026-04-09",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10064",
        "person_id": "USER_002",
        "order_date": "2026-04-14",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10064",
        "person_id": "USER_002",
        "order_date": "2026-04-14",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10064",
        "person_id": "USER_002",
        "order_date": "2026-04-14",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10065",
        "person_id": "USER_002",
        "order_date": "2026-04-16",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10065",
        "person_id": "USER_002",
        "order_date": "2026-04-16",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10066",
        "person_id": "USER_002",
        "order_date": "2026-04-19",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10066",
        "person_id": "USER_002",
        "order_date": "2026-04-19",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10066",
        "person_id": "USER_002",
        "order_date": "2026-04-19",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10067",
        "person_id": "USER_002",
        "order_date": "2026-04-22",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10067",
        "person_id": "USER_002",
        "order_date": "2026-04-22",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10068",
        "person_id": "USER_002",
        "order_date": "2026-04-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10068",
        "person_id": "USER_002",
        "order_date": "2026-04-25",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10069",
        "person_id": "USER_002",
        "order_date": "2026-04-30",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10069",
        "person_id": "USER_002",
        "order_date": "2026-04-30",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10070",
        "person_id": "USER_002",
        "order_date": "2026-05-04",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10071",
        "person_id": "USER_002",
        "order_date": "2026-05-08",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10071",
        "person_id": "USER_002",
        "order_date": "2026-05-08",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10072",
        "person_id": "USER_002",
        "order_date": "2026-05-12",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10073",
        "person_id": "USER_002",
        "order_date": "2026-05-15",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10074",
        "person_id": "USER_002",
        "order_date": "2026-05-17",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10075",
        "person_id": "USER_002",
        "order_date": "2026-05-19",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10075",
        "person_id": "USER_002",
        "order_date": "2026-05-19",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10075",
        "person_id": "USER_002",
        "order_date": "2026-05-19",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10076",
        "person_id": "USER_002",
        "order_date": "2026-05-24",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10076",
        "person_id": "USER_002",
        "order_date": "2026-05-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10077",
        "person_id": "USER_002",
        "order_date": "2026-05-26",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10077",
        "person_id": "USER_002",
        "order_date": "2026-05-26",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10077",
        "person_id": "USER_002",
        "order_date": "2026-05-26",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10078",
        "person_id": "USER_002",
        "order_date": "2026-05-31",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10078",
        "person_id": "USER_002",
        "order_date": "2026-05-31",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10079",
        "person_id": "USER_002",
        "order_date": "2026-06-02",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10080",
        "person_id": "USER_002",
        "order_date": "2026-06-05",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10081",
        "person_id": "USER_002",
        "order_date": "2026-06-10",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10081",
        "person_id": "USER_002",
        "order_date": "2026-06-10",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10081",
        "person_id": "USER_002",
        "order_date": "2026-06-10",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10082",
        "person_id": "USER_002",
        "order_date": "2026-06-15",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10083",
        "person_id": "USER_002",
        "order_date": "2026-06-17",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10084",
        "person_id": "USER_002",
        "order_date": "2026-06-22",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10085",
        "person_id": "USER_002",
        "order_date": "2026-06-27",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10085",
        "person_id": "USER_002",
        "order_date": "2026-06-27",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10086",
        "person_id": "USER_002",
        "order_date": "2026-06-30",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10086",
        "person_id": "USER_002",
        "order_date": "2026-06-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10086",
        "person_id": "USER_002",
        "order_date": "2026-06-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10087",
        "person_id": "USER_002",
        "order_date": "2026-07-02",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10087",
        "person_id": "USER_002",
        "order_date": "2026-07-02",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10088",
        "person_id": "USER_002",
        "order_date": "2026-07-06",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10088",
        "person_id": "USER_002",
        "order_date": "2026-07-06",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10088",
        "person_id": "USER_002",
        "order_date": "2026-07-06",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10089",
        "person_id": "USER_002",
        "order_date": "2026-07-08",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10090",
        "person_id": "USER_002",
        "order_date": "2026-07-11",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10090",
        "person_id": "USER_002",
        "order_date": "2026-07-11",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10091",
        "person_id": "USER_002",
        "order_date": "2026-07-13",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10091",
        "person_id": "USER_002",
        "order_date": "2026-07-13",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10091",
        "person_id": "USER_002",
        "order_date": "2026-07-13",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10092",
        "person_id": "USER_002",
        "order_date": "2026-07-18",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10093",
        "person_id": "USER_002",
        "order_date": "2026-07-21",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10094",
        "person_id": "USER_002",
        "order_date": "2026-07-23",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10094",
        "person_id": "USER_002",
        "order_date": "2026-07-23",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10095",
        "person_id": "USER_002",
        "order_date": "2026-07-28",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10095",
        "person_id": "USER_002",
        "order_date": "2026-07-28",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      }
    ]
  },
  "USER_003": {
    "person_id": "USER_003",
    "total_items_purchased": 63,
    "total_unique_orders": 33,
    "date_range": "2026-02-04 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Health & Pharma"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Groceries & Staples",
      "Snacks & Beverages",
      "Personal Care",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 18,
        "avg_days_between_orders": 10.1
      },
      "Fruits & Vegetables": {
        "total_orders": 15,
        "avg_days_between_orders": 11.5
      },
      "Health & Pharma": {
        "total_orders": 17,
        "avg_days_between_orders": 10.3
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-07-26",
        "days_since_last_order": 7,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-15",
        "days_since_last_order": 18,
        "status": "Occasional Reorder"
      },
      "Health & Pharma": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10096",
        "person_id": "USER_003",
        "order_date": "2026-02-04",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10096",
        "person_id": "USER_003",
        "order_date": "2026-02-04",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10097",
        "person_id": "USER_003",
        "order_date": "2026-02-10",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10098",
        "person_id": "USER_003",
        "order_date": "2026-02-17",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10099",
        "person_id": "USER_003",
        "order_date": "2026-02-24",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10099",
        "person_id": "USER_003",
        "order_date": "2026-02-24",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10100",
        "person_id": "USER_003",
        "order_date": "2026-03-03",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10100",
        "person_id": "USER_003",
        "order_date": "2026-03-03",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10100",
        "person_id": "USER_003",
        "order_date": "2026-03-03",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10101",
        "person_id": "USER_003",
        "order_date": "2026-03-08",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10101",
        "person_id": "USER_003",
        "order_date": "2026-03-08",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10101",
        "person_id": "USER_003",
        "order_date": "2026-03-08",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10102",
        "person_id": "USER_003",
        "order_date": "2026-03-13",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10103",
        "person_id": "USER_003",
        "order_date": "2026-03-18",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10104",
        "person_id": "USER_003",
        "order_date": "2026-03-22",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10104",
        "person_id": "USER_003",
        "order_date": "2026-03-22",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10105",
        "person_id": "USER_003",
        "order_date": "2026-03-28",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10105",
        "person_id": "USER_003",
        "order_date": "2026-03-28",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10106",
        "person_id": "USER_003",
        "order_date": "2026-04-03",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10107",
        "person_id": "USER_003",
        "order_date": "2026-04-07",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10107",
        "person_id": "USER_003",
        "order_date": "2026-04-07",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10107",
        "person_id": "USER_003",
        "order_date": "2026-04-07",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10108",
        "person_id": "USER_003",
        "order_date": "2026-04-12",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10108",
        "person_id": "USER_003",
        "order_date": "2026-04-12",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10108",
        "person_id": "USER_003",
        "order_date": "2026-04-12",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10109",
        "person_id": "USER_003",
        "order_date": "2026-04-17",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10110",
        "person_id": "USER_003",
        "order_date": "2026-04-23",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10111",
        "person_id": "USER_003",
        "order_date": "2026-04-27",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10111",
        "person_id": "USER_003",
        "order_date": "2026-04-27",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10112",
        "person_id": "USER_003",
        "order_date": "2026-05-04",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10113",
        "person_id": "USER_003",
        "order_date": "2026-05-10",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10113",
        "person_id": "USER_003",
        "order_date": "2026-05-10",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10113",
        "person_id": "USER_003",
        "order_date": "2026-05-10",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10114",
        "person_id": "USER_003",
        "order_date": "2026-05-14",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10115",
        "person_id": "USER_003",
        "order_date": "2026-05-18",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10116",
        "person_id": "USER_003",
        "order_date": "2026-05-24",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10116",
        "person_id": "USER_003",
        "order_date": "2026-05-24",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10116",
        "person_id": "USER_003",
        "order_date": "2026-05-24",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10117",
        "person_id": "USER_003",
        "order_date": "2026-05-29",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10117",
        "person_id": "USER_003",
        "order_date": "2026-05-29",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10118",
        "person_id": "USER_003",
        "order_date": "2026-06-05",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10118",
        "person_id": "USER_003",
        "order_date": "2026-06-05",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10119",
        "person_id": "USER_003",
        "order_date": "2026-06-10",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10120",
        "person_id": "USER_003",
        "order_date": "2026-06-15",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10120",
        "person_id": "USER_003",
        "order_date": "2026-06-15",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10120",
        "person_id": "USER_003",
        "order_date": "2026-06-15",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10121",
        "person_id": "USER_003",
        "order_date": "2026-06-19",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10121",
        "person_id": "USER_003",
        "order_date": "2026-06-19",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10121",
        "person_id": "USER_003",
        "order_date": "2026-06-19",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10122",
        "person_id": "USER_003",
        "order_date": "2026-06-26",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10122",
        "person_id": "USER_003",
        "order_date": "2026-06-26",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10122",
        "person_id": "USER_003",
        "order_date": "2026-06-26",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10123",
        "person_id": "USER_003",
        "order_date": "2026-07-03",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10123",
        "person_id": "USER_003",
        "order_date": "2026-07-03",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10123",
        "person_id": "USER_003",
        "order_date": "2026-07-03",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10124",
        "person_id": "USER_003",
        "order_date": "2026-07-08",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10125",
        "person_id": "USER_003",
        "order_date": "2026-07-15",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10125",
        "person_id": "USER_003",
        "order_date": "2026-07-15",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10125",
        "person_id": "USER_003",
        "order_date": "2026-07-15",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10126",
        "person_id": "USER_003",
        "order_date": "2026-07-22",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10126",
        "person_id": "USER_003",
        "order_date": "2026-07-22",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10127",
        "person_id": "USER_003",
        "order_date": "2026-07-26",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10128",
        "person_id": "USER_003",
        "order_date": "2026-08-01",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      }
    ]
  },
  "USER_004": {
    "person_id": "USER_004",
    "total_items_purchased": 49,
    "total_unique_orders": 27,
    "date_range": "2026-02-04 to 2026-07-26",
    "purchased_categories_count": 4,
    "purchased_categories": [
      "Cleaning & Household",
      "Dairy & Milk",
      "Groceries & Staples",
      "Pet Care"
    ],
    "never_touched_categories_count": 5,
    "never_touched_categories": [
      "Bakery",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Cleaning & Household": {
        "total_orders": 5,
        "avg_days_between_orders": 30.8
      },
      "Dairy & Milk": {
        "total_orders": 13,
        "avg_days_between_orders": 14.3
      },
      "Groceries & Staples": {
        "total_orders": 13,
        "avg_days_between_orders": 13.8
      },
      "Pet Care": {
        "total_orders": 14,
        "avg_days_between_orders": 11.6
      }
    },
    "category_recency": {
      "Cleaning & Household": {
        "last_order_date": "2026-06-14",
        "days_since_last_order": 49,
        "status": "Recent Purchase"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-26",
        "days_since_last_order": 7,
        "status": "Regular Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-19",
        "days_since_last_order": 14,
        "status": "Regular Reorder"
      },
      "Pet Care": {
        "last_order_date": "2026-07-19",
        "days_since_last_order": 14,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10129",
        "person_id": "USER_004",
        "order_date": "2026-02-04",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10129",
        "person_id": "USER_004",
        "order_date": "2026-02-04",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10129",
        "person_id": "USER_004",
        "order_date": "2026-02-04",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10130",
        "person_id": "USER_004",
        "order_date": "2026-02-11",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10130",
        "person_id": "USER_004",
        "order_date": "2026-02-11",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10130",
        "person_id": "USER_004",
        "order_date": "2026-02-11",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10131",
        "person_id": "USER_004",
        "order_date": "2026-02-18",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10132",
        "person_id": "USER_004",
        "order_date": "2026-02-23",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10133",
        "person_id": "USER_004",
        "order_date": "2026-03-03",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10133",
        "person_id": "USER_004",
        "order_date": "2026-03-03",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10134",
        "person_id": "USER_004",
        "order_date": "2026-03-08",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10135",
        "person_id": "USER_004",
        "order_date": "2026-03-13",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10135",
        "person_id": "USER_004",
        "order_date": "2026-03-13",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10136",
        "person_id": "USER_004",
        "order_date": "2026-03-20",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10136",
        "person_id": "USER_004",
        "order_date": "2026-03-20",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10137",
        "person_id": "USER_004",
        "order_date": "2026-03-28",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10137",
        "person_id": "USER_004",
        "order_date": "2026-03-28",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10137",
        "person_id": "USER_004",
        "order_date": "2026-03-28",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10138",
        "person_id": "USER_004",
        "order_date": "2026-04-03",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10138",
        "person_id": "USER_004",
        "order_date": "2026-04-03",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10139",
        "person_id": "USER_004",
        "order_date": "2026-04-08",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10139",
        "person_id": "USER_004",
        "order_date": "2026-04-08",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10140",
        "person_id": "USER_004",
        "order_date": "2026-04-16",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10141",
        "person_id": "USER_004",
        "order_date": "2026-04-23",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10142",
        "person_id": "USER_004",
        "order_date": "2026-05-01",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10142",
        "person_id": "USER_004",
        "order_date": "2026-05-01",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10142",
        "person_id": "USER_004",
        "order_date": "2026-05-01",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10143",
        "person_id": "USER_004",
        "order_date": "2026-05-07",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10144",
        "person_id": "USER_004",
        "order_date": "2026-05-13",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10144",
        "person_id": "USER_004",
        "order_date": "2026-05-13",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10144",
        "person_id": "USER_004",
        "order_date": "2026-05-13",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10145",
        "person_id": "USER_004",
        "order_date": "2026-05-20",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10145",
        "person_id": "USER_004",
        "order_date": "2026-05-20",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10146",
        "person_id": "USER_004",
        "order_date": "2026-05-27",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10146",
        "person_id": "USER_004",
        "order_date": "2026-05-27",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10147",
        "person_id": "USER_004",
        "order_date": "2026-06-02",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10147",
        "person_id": "USER_004",
        "order_date": "2026-06-02",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10148",
        "person_id": "USER_004",
        "order_date": "2026-06-07",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10149",
        "person_id": "USER_004",
        "order_date": "2026-06-14",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10149",
        "person_id": "USER_004",
        "order_date": "2026-06-14",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10150",
        "person_id": "USER_004",
        "order_date": "2026-06-19",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10150",
        "person_id": "USER_004",
        "order_date": "2026-06-19",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10151",
        "person_id": "USER_004",
        "order_date": "2026-06-26",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10152",
        "person_id": "USER_004",
        "order_date": "2026-07-04",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10153",
        "person_id": "USER_004",
        "order_date": "2026-07-11",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10154",
        "person_id": "USER_004",
        "order_date": "2026-07-19",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10154",
        "person_id": "USER_004",
        "order_date": "2026-07-19",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10154",
        "person_id": "USER_004",
        "order_date": "2026-07-19",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10155",
        "person_id": "USER_004",
        "order_date": "2026-07-26",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      }
    ]
  },
  "USER_005": {
    "person_id": "USER_005",
    "total_items_purchased": 113,
    "total_unique_orders": 54,
    "date_range": "2026-02-02 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Dairy & Milk",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Groceries & Staples",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 39,
        "avg_days_between_orders": 4.5
      },
      "Dairy & Milk": {
        "total_orders": 19,
        "avg_days_between_orders": 8.4
      },
      "Snacks & Beverages": {
        "total_orders": 30,
        "avg_days_between_orders": 6.2
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-13",
        "days_since_last_order": 20,
        "status": "Occasional Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10156",
        "person_id": "USER_005",
        "order_date": "2026-02-02",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10156",
        "person_id": "USER_005",
        "order_date": "2026-02-02",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10156",
        "person_id": "USER_005",
        "order_date": "2026-02-02",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10157",
        "person_id": "USER_005",
        "order_date": "2026-02-07",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10158",
        "person_id": "USER_005",
        "order_date": "2026-02-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10158",
        "person_id": "USER_005",
        "order_date": "2026-02-11",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10158",
        "person_id": "USER_005",
        "order_date": "2026-02-11",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10159",
        "person_id": "USER_005",
        "order_date": "2026-02-16",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10159",
        "person_id": "USER_005",
        "order_date": "2026-02-16",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10160",
        "person_id": "USER_005",
        "order_date": "2026-02-19",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10160",
        "person_id": "USER_005",
        "order_date": "2026-02-19",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10161",
        "person_id": "USER_005",
        "order_date": "2026-02-23",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10162",
        "person_id": "USER_005",
        "order_date": "2026-02-25",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10162",
        "person_id": "USER_005",
        "order_date": "2026-02-25",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10163",
        "person_id": "USER_005",
        "order_date": "2026-03-02",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10163",
        "person_id": "USER_005",
        "order_date": "2026-03-02",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10163",
        "person_id": "USER_005",
        "order_date": "2026-03-02",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10164",
        "person_id": "USER_005",
        "order_date": "2026-03-04",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10165",
        "person_id": "USER_005",
        "order_date": "2026-03-09",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10165",
        "person_id": "USER_005",
        "order_date": "2026-03-09",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10165",
        "person_id": "USER_005",
        "order_date": "2026-03-09",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10166",
        "person_id": "USER_005",
        "order_date": "2026-03-11",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10166",
        "person_id": "USER_005",
        "order_date": "2026-03-11",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10166",
        "person_id": "USER_005",
        "order_date": "2026-03-11",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10167",
        "person_id": "USER_005",
        "order_date": "2026-03-14",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10167",
        "person_id": "USER_005",
        "order_date": "2026-03-14",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10167",
        "person_id": "USER_005",
        "order_date": "2026-03-14",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10168",
        "person_id": "USER_005",
        "order_date": "2026-03-17",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10169",
        "person_id": "USER_005",
        "order_date": "2026-03-20",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10170",
        "person_id": "USER_005",
        "order_date": "2026-03-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10170",
        "person_id": "USER_005",
        "order_date": "2026-03-25",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10170",
        "person_id": "USER_005",
        "order_date": "2026-03-25",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10171",
        "person_id": "USER_005",
        "order_date": "2026-03-30",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10171",
        "person_id": "USER_005",
        "order_date": "2026-03-30",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10172",
        "person_id": "USER_005",
        "order_date": "2026-04-01",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10172",
        "person_id": "USER_005",
        "order_date": "2026-04-01",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10173",
        "person_id": "USER_005",
        "order_date": "2026-04-05",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10173",
        "person_id": "USER_005",
        "order_date": "2026-04-05",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10174",
        "person_id": "USER_005",
        "order_date": "2026-04-09",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10174",
        "person_id": "USER_005",
        "order_date": "2026-04-09",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10174",
        "person_id": "USER_005",
        "order_date": "2026-04-09",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10175",
        "person_id": "USER_005",
        "order_date": "2026-04-11",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10176",
        "person_id": "USER_005",
        "order_date": "2026-04-13",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10176",
        "person_id": "USER_005",
        "order_date": "2026-04-13",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10176",
        "person_id": "USER_005",
        "order_date": "2026-04-13",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10177",
        "person_id": "USER_005",
        "order_date": "2026-04-16",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10178",
        "person_id": "USER_005",
        "order_date": "2026-04-18",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10178",
        "person_id": "USER_005",
        "order_date": "2026-04-18",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10179",
        "person_id": "USER_005",
        "order_date": "2026-04-21",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10180",
        "person_id": "USER_005",
        "order_date": "2026-04-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10180",
        "person_id": "USER_005",
        "order_date": "2026-04-25",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10180",
        "person_id": "USER_005",
        "order_date": "2026-04-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10181",
        "person_id": "USER_005",
        "order_date": "2026-04-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10182",
        "person_id": "USER_005",
        "order_date": "2026-05-02",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10183",
        "person_id": "USER_005",
        "order_date": "2026-05-04",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10184",
        "person_id": "USER_005",
        "order_date": "2026-05-09",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10184",
        "person_id": "USER_005",
        "order_date": "2026-05-09",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10184",
        "person_id": "USER_005",
        "order_date": "2026-05-09",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10185",
        "person_id": "USER_005",
        "order_date": "2026-05-12",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10185",
        "person_id": "USER_005",
        "order_date": "2026-05-12",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10186",
        "person_id": "USER_005",
        "order_date": "2026-05-15",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10186",
        "person_id": "USER_005",
        "order_date": "2026-05-15",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10186",
        "person_id": "USER_005",
        "order_date": "2026-05-15",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10187",
        "person_id": "USER_005",
        "order_date": "2026-05-17",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10188",
        "person_id": "USER_005",
        "order_date": "2026-05-19",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10188",
        "person_id": "USER_005",
        "order_date": "2026-05-19",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10189",
        "person_id": "USER_005",
        "order_date": "2026-05-21",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10189",
        "person_id": "USER_005",
        "order_date": "2026-05-21",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10189",
        "person_id": "USER_005",
        "order_date": "2026-05-21",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10190",
        "person_id": "USER_005",
        "order_date": "2026-05-24",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10190",
        "person_id": "USER_005",
        "order_date": "2026-05-24",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10191",
        "person_id": "USER_005",
        "order_date": "2026-05-27",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10192",
        "person_id": "USER_005",
        "order_date": "2026-05-30",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10192",
        "person_id": "USER_005",
        "order_date": "2026-05-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10193",
        "person_id": "USER_005",
        "order_date": "2026-06-04",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10194",
        "person_id": "USER_005",
        "order_date": "2026-06-07",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10194",
        "person_id": "USER_005",
        "order_date": "2026-06-07",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10194",
        "person_id": "USER_005",
        "order_date": "2026-06-07",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10195",
        "person_id": "USER_005",
        "order_date": "2026-06-11",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10195",
        "person_id": "USER_005",
        "order_date": "2026-06-11",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10196",
        "person_id": "USER_005",
        "order_date": "2026-06-16",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10196",
        "person_id": "USER_005",
        "order_date": "2026-06-16",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10196",
        "person_id": "USER_005",
        "order_date": "2026-06-16",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10197",
        "person_id": "USER_005",
        "order_date": "2026-06-18",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10198",
        "person_id": "USER_005",
        "order_date": "2026-06-21",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10198",
        "person_id": "USER_005",
        "order_date": "2026-06-21",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10199",
        "person_id": "USER_005",
        "order_date": "2026-06-25",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10199",
        "person_id": "USER_005",
        "order_date": "2026-06-25",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10199",
        "person_id": "USER_005",
        "order_date": "2026-06-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10200",
        "person_id": "USER_005",
        "order_date": "2026-06-30",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10200",
        "person_id": "USER_005",
        "order_date": "2026-06-30",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10201",
        "person_id": "USER_005",
        "order_date": "2026-07-03",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10201",
        "person_id": "USER_005",
        "order_date": "2026-07-03",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10201",
        "person_id": "USER_005",
        "order_date": "2026-07-03",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10202",
        "person_id": "USER_005",
        "order_date": "2026-07-06",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10202",
        "person_id": "USER_005",
        "order_date": "2026-07-06",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10202",
        "person_id": "USER_005",
        "order_date": "2026-07-06",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10203",
        "person_id": "USER_005",
        "order_date": "2026-07-09",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10203",
        "person_id": "USER_005",
        "order_date": "2026-07-09",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10204",
        "person_id": "USER_005",
        "order_date": "2026-07-13",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10204",
        "person_id": "USER_005",
        "order_date": "2026-07-13",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10204",
        "person_id": "USER_005",
        "order_date": "2026-07-13",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10205",
        "person_id": "USER_005",
        "order_date": "2026-07-17",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10205",
        "person_id": "USER_005",
        "order_date": "2026-07-17",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10205",
        "person_id": "USER_005",
        "order_date": "2026-07-17",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10206",
        "person_id": "USER_005",
        "order_date": "2026-07-20",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10206",
        "person_id": "USER_005",
        "order_date": "2026-07-20",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10206",
        "person_id": "USER_005",
        "order_date": "2026-07-20",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10207",
        "person_id": "USER_005",
        "order_date": "2026-07-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10207",
        "person_id": "USER_005",
        "order_date": "2026-07-25",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10207",
        "person_id": "USER_005",
        "order_date": "2026-07-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10208",
        "person_id": "USER_005",
        "order_date": "2026-07-28",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10209",
        "person_id": "USER_005",
        "order_date": "2026-08-01",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      }
    ]
  },
  "USER_006": {
    "person_id": "USER_006",
    "total_items_purchased": 48,
    "total_unique_orders": 24,
    "date_range": "2026-02-04 to 2026-07-25",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Fruits & Vegetables",
      "Health & Pharma",
      "Personal Care"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Bakery",
      "Groceries & Staples",
      "Snacks & Beverages",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Fruits & Vegetables": {
        "total_orders": 15,
        "avg_days_between_orders": 11.8
      },
      "Health & Pharma": {
        "total_orders": 13,
        "avg_days_between_orders": 14.2
      },
      "Personal Care": {
        "total_orders": 13,
        "avg_days_between_orders": 11.9
      }
    },
    "category_recency": {
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-25",
        "days_since_last_order": 8,
        "status": "Regular Reorder"
      },
      "Health & Pharma": {
        "last_order_date": "2026-07-25",
        "days_since_last_order": 8,
        "status": "Regular Reorder"
      },
      "Personal Care": {
        "last_order_date": "2026-07-18",
        "days_since_last_order": 15,
        "status": "Occasional Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10210",
        "person_id": "USER_006",
        "order_date": "2026-02-04",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10211",
        "person_id": "USER_006",
        "order_date": "2026-02-10",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10211",
        "person_id": "USER_006",
        "order_date": "2026-02-10",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10212",
        "person_id": "USER_006",
        "order_date": "2026-02-17",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10213",
        "person_id": "USER_006",
        "order_date": "2026-02-25",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10214",
        "person_id": "USER_006",
        "order_date": "2026-03-06",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10214",
        "person_id": "USER_006",
        "order_date": "2026-03-06",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10215",
        "person_id": "USER_006",
        "order_date": "2026-03-12",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10215",
        "person_id": "USER_006",
        "order_date": "2026-03-12",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10216",
        "person_id": "USER_006",
        "order_date": "2026-03-18",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10216",
        "person_id": "USER_006",
        "order_date": "2026-03-18",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10216",
        "person_id": "USER_006",
        "order_date": "2026-03-18",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10217",
        "person_id": "USER_006",
        "order_date": "2026-03-27",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10217",
        "person_id": "USER_006",
        "order_date": "2026-03-27",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10217",
        "person_id": "USER_006",
        "order_date": "2026-03-27",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10218",
        "person_id": "USER_006",
        "order_date": "2026-04-04",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10218",
        "person_id": "USER_006",
        "order_date": "2026-04-04",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10218",
        "person_id": "USER_006",
        "order_date": "2026-04-04",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10219",
        "person_id": "USER_006",
        "order_date": "2026-04-10",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10219",
        "person_id": "USER_006",
        "order_date": "2026-04-10",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10219",
        "person_id": "USER_006",
        "order_date": "2026-04-10",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10220",
        "person_id": "USER_006",
        "order_date": "2026-04-16",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10221",
        "person_id": "USER_006",
        "order_date": "2026-04-25",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10222",
        "person_id": "USER_006",
        "order_date": "2026-05-04",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10222",
        "person_id": "USER_006",
        "order_date": "2026-05-04",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10223",
        "person_id": "USER_006",
        "order_date": "2026-05-11",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10224",
        "person_id": "USER_006",
        "order_date": "2026-05-20",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10225",
        "person_id": "USER_006",
        "order_date": "2026-05-27",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10225",
        "person_id": "USER_006",
        "order_date": "2026-05-27",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10225",
        "person_id": "USER_006",
        "order_date": "2026-05-27",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10226",
        "person_id": "USER_006",
        "order_date": "2026-06-05",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10226",
        "person_id": "USER_006",
        "order_date": "2026-06-05",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10227",
        "person_id": "USER_006",
        "order_date": "2026-06-13",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10227",
        "person_id": "USER_006",
        "order_date": "2026-06-13",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10227",
        "person_id": "USER_006",
        "order_date": "2026-06-13",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10228",
        "person_id": "USER_006",
        "order_date": "2026-06-19",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10228",
        "person_id": "USER_006",
        "order_date": "2026-06-19",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10229",
        "person_id": "USER_006",
        "order_date": "2026-06-28",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10230",
        "person_id": "USER_006",
        "order_date": "2026-07-04",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10230",
        "person_id": "USER_006",
        "order_date": "2026-07-04",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10230",
        "person_id": "USER_006",
        "order_date": "2026-07-04",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10231",
        "person_id": "USER_006",
        "order_date": "2026-07-10",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10231",
        "person_id": "USER_006",
        "order_date": "2026-07-10",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10231",
        "person_id": "USER_006",
        "order_date": "2026-07-10",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10232",
        "person_id": "USER_006",
        "order_date": "2026-07-18",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10232",
        "person_id": "USER_006",
        "order_date": "2026-07-18",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10233",
        "person_id": "USER_006",
        "order_date": "2026-07-25",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10233",
        "person_id": "USER_006",
        "order_date": "2026-07-25",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      }
    ]
  },
  "USER_007": {
    "person_id": "USER_007",
    "total_items_purchased": 44,
    "total_unique_orders": 22,
    "date_range": "2026-02-04 to 2026-07-28",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Cleaning & Household",
      "Dairy & Milk",
      "Groceries & Staples"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Cleaning & Household": {
        "total_orders": 15,
        "avg_days_between_orders": 11.3
      },
      "Dairy & Milk": {
        "total_orders": 7,
        "avg_days_between_orders": 23.8
      },
      "Groceries & Staples": {
        "total_orders": 14,
        "avg_days_between_orders": 13.4
      }
    },
    "category_recency": {
      "Cleaning & Household": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-21",
        "days_since_last_order": 12,
        "status": "Regular Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10234",
        "person_id": "USER_007",
        "order_date": "2026-02-04",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10234",
        "person_id": "USER_007",
        "order_date": "2026-02-04",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10235",
        "person_id": "USER_007",
        "order_date": "2026-02-12",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10236",
        "person_id": "USER_007",
        "order_date": "2026-02-20",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10236",
        "person_id": "USER_007",
        "order_date": "2026-02-20",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10237",
        "person_id": "USER_007",
        "order_date": "2026-02-28",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10237",
        "person_id": "USER_007",
        "order_date": "2026-02-28",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10237",
        "person_id": "USER_007",
        "order_date": "2026-02-28",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10238",
        "person_id": "USER_007",
        "order_date": "2026-03-10",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10239",
        "person_id": "USER_007",
        "order_date": "2026-03-18",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10240",
        "person_id": "USER_007",
        "order_date": "2026-03-28",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10240",
        "person_id": "USER_007",
        "order_date": "2026-03-28",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10240",
        "person_id": "USER_007",
        "order_date": "2026-03-28",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10241",
        "person_id": "USER_007",
        "order_date": "2026-04-04",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10241",
        "person_id": "USER_007",
        "order_date": "2026-04-04",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10241",
        "person_id": "USER_007",
        "order_date": "2026-04-04",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10242",
        "person_id": "USER_007",
        "order_date": "2026-04-12",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10242",
        "person_id": "USER_007",
        "order_date": "2026-04-12",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10243",
        "person_id": "USER_007",
        "order_date": "2026-04-19",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10243",
        "person_id": "USER_007",
        "order_date": "2026-04-19",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10243",
        "person_id": "USER_007",
        "order_date": "2026-04-19",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10244",
        "person_id": "USER_007",
        "order_date": "2026-04-29",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10244",
        "person_id": "USER_007",
        "order_date": "2026-04-29",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10245",
        "person_id": "USER_007",
        "order_date": "2026-05-07",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10245",
        "person_id": "USER_007",
        "order_date": "2026-05-07",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10245",
        "person_id": "USER_007",
        "order_date": "2026-05-07",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10246",
        "person_id": "USER_007",
        "order_date": "2026-05-14",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10247",
        "person_id": "USER_007",
        "order_date": "2026-05-23",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10248",
        "person_id": "USER_007",
        "order_date": "2026-06-01",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10248",
        "person_id": "USER_007",
        "order_date": "2026-06-01",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10248",
        "person_id": "USER_007",
        "order_date": "2026-06-01",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10249",
        "person_id": "USER_007",
        "order_date": "2026-06-09",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10249",
        "person_id": "USER_007",
        "order_date": "2026-06-09",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10250",
        "person_id": "USER_007",
        "order_date": "2026-06-19",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10250",
        "person_id": "USER_007",
        "order_date": "2026-06-19",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10251",
        "person_id": "USER_007",
        "order_date": "2026-06-26",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10252",
        "person_id": "USER_007",
        "order_date": "2026-07-03",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10252",
        "person_id": "USER_007",
        "order_date": "2026-07-03",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10253",
        "person_id": "USER_007",
        "order_date": "2026-07-12",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10253",
        "person_id": "USER_007",
        "order_date": "2026-07-12",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10254",
        "person_id": "USER_007",
        "order_date": "2026-07-21",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10254",
        "person_id": "USER_007",
        "order_date": "2026-07-21",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10255",
        "person_id": "USER_007",
        "order_date": "2026-07-28",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10255",
        "person_id": "USER_007",
        "order_date": "2026-07-28",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      }
    ]
  },
  "USER_008": {
    "person_id": "USER_008",
    "total_items_purchased": 97,
    "total_unique_orders": 47,
    "date_range": "2026-02-04 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Dairy & Milk",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Groceries & Staples",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 22,
        "avg_days_between_orders": 8.5
      },
      "Dairy & Milk": {
        "total_orders": 32,
        "avg_days_between_orders": 5.5
      },
      "Snacks & Beverages": {
        "total_orders": 14,
        "avg_days_between_orders": 12.9
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10256",
        "person_id": "USER_008",
        "order_date": "2026-02-04",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10256",
        "person_id": "USER_008",
        "order_date": "2026-02-04",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10257",
        "person_id": "USER_008",
        "order_date": "2026-02-09",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10257",
        "person_id": "USER_008",
        "order_date": "2026-02-09",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10258",
        "person_id": "USER_008",
        "order_date": "2026-02-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10258",
        "person_id": "USER_008",
        "order_date": "2026-02-11",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10258",
        "person_id": "USER_008",
        "order_date": "2026-02-11",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10259",
        "person_id": "USER_008",
        "order_date": "2026-02-14",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10259",
        "person_id": "USER_008",
        "order_date": "2026-02-14",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10259",
        "person_id": "USER_008",
        "order_date": "2026-02-14",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10260",
        "person_id": "USER_008",
        "order_date": "2026-02-17",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10260",
        "person_id": "USER_008",
        "order_date": "2026-02-17",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10260",
        "person_id": "USER_008",
        "order_date": "2026-02-17",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10261",
        "person_id": "USER_008",
        "order_date": "2026-02-20",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10261",
        "person_id": "USER_008",
        "order_date": "2026-02-20",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10262",
        "person_id": "USER_008",
        "order_date": "2026-02-25",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10263",
        "person_id": "USER_008",
        "order_date": "2026-03-01",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10263",
        "person_id": "USER_008",
        "order_date": "2026-03-01",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10264",
        "person_id": "USER_008",
        "order_date": "2026-03-05",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10265",
        "person_id": "USER_008",
        "order_date": "2026-03-07",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10265",
        "person_id": "USER_008",
        "order_date": "2026-03-07",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10265",
        "person_id": "USER_008",
        "order_date": "2026-03-07",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10266",
        "person_id": "USER_008",
        "order_date": "2026-03-12",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10266",
        "person_id": "USER_008",
        "order_date": "2026-03-12",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10267",
        "person_id": "USER_008",
        "order_date": "2026-03-16",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10267",
        "person_id": "USER_008",
        "order_date": "2026-03-16",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10267",
        "person_id": "USER_008",
        "order_date": "2026-03-16",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10268",
        "person_id": "USER_008",
        "order_date": "2026-03-21",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10268",
        "person_id": "USER_008",
        "order_date": "2026-03-21",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10268",
        "person_id": "USER_008",
        "order_date": "2026-03-21",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10269",
        "person_id": "USER_008",
        "order_date": "2026-03-25",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10270",
        "person_id": "USER_008",
        "order_date": "2026-03-28",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10270",
        "person_id": "USER_008",
        "order_date": "2026-03-28",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10270",
        "person_id": "USER_008",
        "order_date": "2026-03-28",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10271",
        "person_id": "USER_008",
        "order_date": "2026-04-02",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10271",
        "person_id": "USER_008",
        "order_date": "2026-04-02",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10271",
        "person_id": "USER_008",
        "order_date": "2026-04-02",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10272",
        "person_id": "USER_008",
        "order_date": "2026-04-05",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10273",
        "person_id": "USER_008",
        "order_date": "2026-04-09",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10274",
        "person_id": "USER_008",
        "order_date": "2026-04-14",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10274",
        "person_id": "USER_008",
        "order_date": "2026-04-14",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10274",
        "person_id": "USER_008",
        "order_date": "2026-04-14",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10275",
        "person_id": "USER_008",
        "order_date": "2026-04-19",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10276",
        "person_id": "USER_008",
        "order_date": "2026-04-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10276",
        "person_id": "USER_008",
        "order_date": "2026-04-24",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10277",
        "person_id": "USER_008",
        "order_date": "2026-04-29",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10278",
        "person_id": "USER_008",
        "order_date": "2026-05-03",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10278",
        "person_id": "USER_008",
        "order_date": "2026-05-03",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10278",
        "person_id": "USER_008",
        "order_date": "2026-05-03",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10279",
        "person_id": "USER_008",
        "order_date": "2026-05-06",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10279",
        "person_id": "USER_008",
        "order_date": "2026-05-06",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10279",
        "person_id": "USER_008",
        "order_date": "2026-05-06",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10280",
        "person_id": "USER_008",
        "order_date": "2026-05-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10281",
        "person_id": "USER_008",
        "order_date": "2026-05-15",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10281",
        "person_id": "USER_008",
        "order_date": "2026-05-15",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10281",
        "person_id": "USER_008",
        "order_date": "2026-05-15",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10282",
        "person_id": "USER_008",
        "order_date": "2026-05-20",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10283",
        "person_id": "USER_008",
        "order_date": "2026-05-24",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10283",
        "person_id": "USER_008",
        "order_date": "2026-05-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10284",
        "person_id": "USER_008",
        "order_date": "2026-05-29",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10285",
        "person_id": "USER_008",
        "order_date": "2026-05-31",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10285",
        "person_id": "USER_008",
        "order_date": "2026-05-31",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10286",
        "person_id": "USER_008",
        "order_date": "2026-06-04",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10287",
        "person_id": "USER_008",
        "order_date": "2026-06-08",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10287",
        "person_id": "USER_008",
        "order_date": "2026-06-08",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10287",
        "person_id": "USER_008",
        "order_date": "2026-06-08",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10288",
        "person_id": "USER_008",
        "order_date": "2026-06-13",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10289",
        "person_id": "USER_008",
        "order_date": "2026-06-16",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10289",
        "person_id": "USER_008",
        "order_date": "2026-06-16",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10290",
        "person_id": "USER_008",
        "order_date": "2026-06-21",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10291",
        "person_id": "USER_008",
        "order_date": "2026-06-23",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10291",
        "person_id": "USER_008",
        "order_date": "2026-06-23",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10291",
        "person_id": "USER_008",
        "order_date": "2026-06-23",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10292",
        "person_id": "USER_008",
        "order_date": "2026-06-26",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10293",
        "person_id": "USER_008",
        "order_date": "2026-06-30",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10294",
        "person_id": "USER_008",
        "order_date": "2026-07-04",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10294",
        "person_id": "USER_008",
        "order_date": "2026-07-04",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10294",
        "person_id": "USER_008",
        "order_date": "2026-07-04",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10295",
        "person_id": "USER_008",
        "order_date": "2026-07-06",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10295",
        "person_id": "USER_008",
        "order_date": "2026-07-06",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10295",
        "person_id": "USER_008",
        "order_date": "2026-07-06",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10296",
        "person_id": "USER_008",
        "order_date": "2026-07-08",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10296",
        "person_id": "USER_008",
        "order_date": "2026-07-08",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10297",
        "person_id": "USER_008",
        "order_date": "2026-07-10",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10297",
        "person_id": "USER_008",
        "order_date": "2026-07-10",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10297",
        "person_id": "USER_008",
        "order_date": "2026-07-10",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10298",
        "person_id": "USER_008",
        "order_date": "2026-07-15",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10298",
        "person_id": "USER_008",
        "order_date": "2026-07-15",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10298",
        "person_id": "USER_008",
        "order_date": "2026-07-15",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10299",
        "person_id": "USER_008",
        "order_date": "2026-07-18",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10300",
        "person_id": "USER_008",
        "order_date": "2026-07-23",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10300",
        "person_id": "USER_008",
        "order_date": "2026-07-23",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10301",
        "person_id": "USER_008",
        "order_date": "2026-07-27",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10301",
        "person_id": "USER_008",
        "order_date": "2026-07-27",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10302",
        "person_id": "USER_008",
        "order_date": "2026-08-01",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10302",
        "person_id": "USER_008",
        "order_date": "2026-08-01",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10302",
        "person_id": "USER_008",
        "order_date": "2026-08-01",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      }
    ]
  },
  "USER_009": {
    "person_id": "USER_009",
    "total_items_purchased": 78,
    "total_unique_orders": 42,
    "date_range": "2026-02-01 to 2026-07-29",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Health & Pharma"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Groceries & Staples",
      "Snacks & Beverages",
      "Personal Care",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 25,
        "avg_days_between_orders": 7.4
      },
      "Fruits & Vegetables": {
        "total_orders": 17,
        "avg_days_between_orders": 9.9
      },
      "Health & Pharma": {
        "total_orders": 24,
        "avg_days_between_orders": 6.7
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-07-29",
        "days_since_last_order": 4,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-17",
        "days_since_last_order": 16,
        "status": "Occasional Reorder"
      },
      "Health & Pharma": {
        "last_order_date": "2026-07-14",
        "days_since_last_order": 19,
        "status": "Occasional Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10303",
        "person_id": "USER_009",
        "order_date": "2026-02-01",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10304",
        "person_id": "USER_009",
        "order_date": "2026-02-05",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10305",
        "person_id": "USER_009",
        "order_date": "2026-02-09",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10305",
        "person_id": "USER_009",
        "order_date": "2026-02-09",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10306",
        "person_id": "USER_009",
        "order_date": "2026-02-13",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10306",
        "person_id": "USER_009",
        "order_date": "2026-02-13",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10306",
        "person_id": "USER_009",
        "order_date": "2026-02-13",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10307",
        "person_id": "USER_009",
        "order_date": "2026-02-18",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10307",
        "person_id": "USER_009",
        "order_date": "2026-02-18",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10307",
        "person_id": "USER_009",
        "order_date": "2026-02-18",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10308",
        "person_id": "USER_009",
        "order_date": "2026-02-24",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10309",
        "person_id": "USER_009",
        "order_date": "2026-02-27",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10309",
        "person_id": "USER_009",
        "order_date": "2026-02-27",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10309",
        "person_id": "USER_009",
        "order_date": "2026-02-27",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10310",
        "person_id": "USER_009",
        "order_date": "2026-03-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10311",
        "person_id": "USER_009",
        "order_date": "2026-03-05",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10311",
        "person_id": "USER_009",
        "order_date": "2026-03-05",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10311",
        "person_id": "USER_009",
        "order_date": "2026-03-05",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10312",
        "person_id": "USER_009",
        "order_date": "2026-03-10",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10312",
        "person_id": "USER_009",
        "order_date": "2026-03-10",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10313",
        "person_id": "USER_009",
        "order_date": "2026-03-14",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10313",
        "person_id": "USER_009",
        "order_date": "2026-03-14",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10314",
        "person_id": "USER_009",
        "order_date": "2026-03-20",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10314",
        "person_id": "USER_009",
        "order_date": "2026-03-20",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10315",
        "person_id": "USER_009",
        "order_date": "2026-03-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10316",
        "person_id": "USER_009",
        "order_date": "2026-03-27",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10316",
        "person_id": "USER_009",
        "order_date": "2026-03-27",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10316",
        "person_id": "USER_009",
        "order_date": "2026-03-27",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10317",
        "person_id": "USER_009",
        "order_date": "2026-03-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10318",
        "person_id": "USER_009",
        "order_date": "2026-04-02",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10318",
        "person_id": "USER_009",
        "order_date": "2026-04-02",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10318",
        "person_id": "USER_009",
        "order_date": "2026-04-02",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10319",
        "person_id": "USER_009",
        "order_date": "2026-04-08",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10320",
        "person_id": "USER_009",
        "order_date": "2026-04-11",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10320",
        "person_id": "USER_009",
        "order_date": "2026-04-11",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10321",
        "person_id": "USER_009",
        "order_date": "2026-04-15",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10322",
        "person_id": "USER_009",
        "order_date": "2026-04-21",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10322",
        "person_id": "USER_009",
        "order_date": "2026-04-21",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10322",
        "person_id": "USER_009",
        "order_date": "2026-04-21",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10323",
        "person_id": "USER_009",
        "order_date": "2026-04-27",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10323",
        "person_id": "USER_009",
        "order_date": "2026-04-27",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10324",
        "person_id": "USER_009",
        "order_date": "2026-04-30",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10324",
        "person_id": "USER_009",
        "order_date": "2026-04-30",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10325",
        "person_id": "USER_009",
        "order_date": "2026-05-04",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10325",
        "person_id": "USER_009",
        "order_date": "2026-05-04",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10325",
        "person_id": "USER_009",
        "order_date": "2026-05-04",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10326",
        "person_id": "USER_009",
        "order_date": "2026-05-09",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10326",
        "person_id": "USER_009",
        "order_date": "2026-05-09",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10326",
        "person_id": "USER_009",
        "order_date": "2026-05-09",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10327",
        "person_id": "USER_009",
        "order_date": "2026-05-12",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10327",
        "person_id": "USER_009",
        "order_date": "2026-05-12",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10328",
        "person_id": "USER_009",
        "order_date": "2026-05-16",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10328",
        "person_id": "USER_009",
        "order_date": "2026-05-16",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10328",
        "person_id": "USER_009",
        "order_date": "2026-05-16",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10329",
        "person_id": "USER_009",
        "order_date": "2026-05-20",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10329",
        "person_id": "USER_009",
        "order_date": "2026-05-20",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10329",
        "person_id": "USER_009",
        "order_date": "2026-05-20",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10330",
        "person_id": "USER_009",
        "order_date": "2026-05-25",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10331",
        "person_id": "USER_009",
        "order_date": "2026-05-29",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10331",
        "person_id": "USER_009",
        "order_date": "2026-05-29",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10331",
        "person_id": "USER_009",
        "order_date": "2026-05-29",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10332",
        "person_id": "USER_009",
        "order_date": "2026-06-04",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10333",
        "person_id": "USER_009",
        "order_date": "2026-06-09",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10334",
        "person_id": "USER_009",
        "order_date": "2026-06-15",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10335",
        "person_id": "USER_009",
        "order_date": "2026-06-21",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10336",
        "person_id": "USER_009",
        "order_date": "2026-06-24",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10337",
        "person_id": "USER_009",
        "order_date": "2026-06-27",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10337",
        "person_id": "USER_009",
        "order_date": "2026-06-27",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10338",
        "person_id": "USER_009",
        "order_date": "2026-06-30",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10338",
        "person_id": "USER_009",
        "order_date": "2026-06-30",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10339",
        "person_id": "USER_009",
        "order_date": "2026-07-04",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10339",
        "person_id": "USER_009",
        "order_date": "2026-07-04",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10340",
        "person_id": "USER_009",
        "order_date": "2026-07-08",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10341",
        "person_id": "USER_009",
        "order_date": "2026-07-14",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10342",
        "person_id": "USER_009",
        "order_date": "2026-07-17",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10342",
        "person_id": "USER_009",
        "order_date": "2026-07-17",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10343",
        "person_id": "USER_009",
        "order_date": "2026-07-23",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10344",
        "person_id": "USER_009",
        "order_date": "2026-07-29",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      }
    ]
  },
  "USER_010": {
    "person_id": "USER_010",
    "total_items_purchased": 73,
    "total_unique_orders": 35,
    "date_range": "2026-02-01 to 2026-07-29",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Groceries & Staples",
      "Pet Care",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Bakery",
      "Personal Care",
      "Health & Pharma",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Groceries & Staples": {
        "total_orders": 13,
        "avg_days_between_orders": 14.3
      },
      "Pet Care": {
        "total_orders": 20,
        "avg_days_between_orders": 9.0
      },
      "Snacks & Beverages": {
        "total_orders": 24,
        "avg_days_between_orders": 7.0
      }
    },
    "category_recency": {
      "Groceries & Staples": {
        "last_order_date": "2026-07-23",
        "days_since_last_order": 10,
        "status": "Regular Reorder"
      },
      "Pet Care": {
        "last_order_date": "2026-07-29",
        "days_since_last_order": 4,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-29",
        "days_since_last_order": 4,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10345",
        "person_id": "USER_010",
        "order_date": "2026-02-01",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10346",
        "person_id": "USER_010",
        "order_date": "2026-02-08",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10346",
        "person_id": "USER_010",
        "order_date": "2026-02-08",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10346",
        "person_id": "USER_010",
        "order_date": "2026-02-08",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10347",
        "person_id": "USER_010",
        "order_date": "2026-02-13",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10348",
        "person_id": "USER_010",
        "order_date": "2026-02-18",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10349",
        "person_id": "USER_010",
        "order_date": "2026-02-23",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10349",
        "person_id": "USER_010",
        "order_date": "2026-02-23",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10349",
        "person_id": "USER_010",
        "order_date": "2026-02-23",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10350",
        "person_id": "USER_010",
        "order_date": "2026-02-27",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10350",
        "person_id": "USER_010",
        "order_date": "2026-02-27",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10351",
        "person_id": "USER_010",
        "order_date": "2026-03-06",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10351",
        "person_id": "USER_010",
        "order_date": "2026-03-06",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10351",
        "person_id": "USER_010",
        "order_date": "2026-03-06",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10352",
        "person_id": "USER_010",
        "order_date": "2026-03-13",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10352",
        "person_id": "USER_010",
        "order_date": "2026-03-13",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10353",
        "person_id": "USER_010",
        "order_date": "2026-03-18",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10353",
        "person_id": "USER_010",
        "order_date": "2026-03-18",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10354",
        "person_id": "USER_010",
        "order_date": "2026-03-23",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10354",
        "person_id": "USER_010",
        "order_date": "2026-03-23",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10355",
        "person_id": "USER_010",
        "order_date": "2026-03-28",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10356",
        "person_id": "USER_010",
        "order_date": "2026-04-01",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10356",
        "person_id": "USER_010",
        "order_date": "2026-04-01",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10357",
        "person_id": "USER_010",
        "order_date": "2026-04-05",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10357",
        "person_id": "USER_010",
        "order_date": "2026-04-05",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10357",
        "person_id": "USER_010",
        "order_date": "2026-04-05",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10358",
        "person_id": "USER_010",
        "order_date": "2026-04-09",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10358",
        "person_id": "USER_010",
        "order_date": "2026-04-09",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10359",
        "person_id": "USER_010",
        "order_date": "2026-04-13",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10359",
        "person_id": "USER_010",
        "order_date": "2026-04-13",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10360",
        "person_id": "USER_010",
        "order_date": "2026-04-20",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10360",
        "person_id": "USER_010",
        "order_date": "2026-04-20",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10361",
        "person_id": "USER_010",
        "order_date": "2026-04-24",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10361",
        "person_id": "USER_010",
        "order_date": "2026-04-24",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10361",
        "person_id": "USER_010",
        "order_date": "2026-04-24",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10362",
        "person_id": "USER_010",
        "order_date": "2026-04-30",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10362",
        "person_id": "USER_010",
        "order_date": "2026-04-30",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10362",
        "person_id": "USER_010",
        "order_date": "2026-04-30",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10363",
        "person_id": "USER_010",
        "order_date": "2026-05-07",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10363",
        "person_id": "USER_010",
        "order_date": "2026-05-07",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10364",
        "person_id": "USER_010",
        "order_date": "2026-05-14",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10364",
        "person_id": "USER_010",
        "order_date": "2026-05-14",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10364",
        "person_id": "USER_010",
        "order_date": "2026-05-14",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10365",
        "person_id": "USER_010",
        "order_date": "2026-05-18",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10366",
        "person_id": "USER_010",
        "order_date": "2026-05-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10366",
        "person_id": "USER_010",
        "order_date": "2026-05-24",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10367",
        "person_id": "USER_010",
        "order_date": "2026-05-28",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10367",
        "person_id": "USER_010",
        "order_date": "2026-05-28",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10367",
        "person_id": "USER_010",
        "order_date": "2026-05-28",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10368",
        "person_id": "USER_010",
        "order_date": "2026-06-02",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10369",
        "person_id": "USER_010",
        "order_date": "2026-06-06",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10369",
        "person_id": "USER_010",
        "order_date": "2026-06-06",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10370",
        "person_id": "USER_010",
        "order_date": "2026-06-13",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10370",
        "person_id": "USER_010",
        "order_date": "2026-06-13",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10371",
        "person_id": "USER_010",
        "order_date": "2026-06-17",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10371",
        "person_id": "USER_010",
        "order_date": "2026-06-17",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10372",
        "person_id": "USER_010",
        "order_date": "2026-06-23",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10373",
        "person_id": "USER_010",
        "order_date": "2026-06-27",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10373",
        "person_id": "USER_010",
        "order_date": "2026-06-27",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10374",
        "person_id": "USER_010",
        "order_date": "2026-07-03",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10375",
        "person_id": "USER_010",
        "order_date": "2026-07-08",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10375",
        "person_id": "USER_010",
        "order_date": "2026-07-08",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10375",
        "person_id": "USER_010",
        "order_date": "2026-07-08",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10376",
        "person_id": "USER_010",
        "order_date": "2026-07-12",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10376",
        "person_id": "USER_010",
        "order_date": "2026-07-12",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10376",
        "person_id": "USER_010",
        "order_date": "2026-07-12",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10377",
        "person_id": "USER_010",
        "order_date": "2026-07-17",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10377",
        "person_id": "USER_010",
        "order_date": "2026-07-17",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10377",
        "person_id": "USER_010",
        "order_date": "2026-07-17",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10378",
        "person_id": "USER_010",
        "order_date": "2026-07-23",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10379",
        "person_id": "USER_010",
        "order_date": "2026-07-29",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10379",
        "person_id": "USER_010",
        "order_date": "2026-07-29",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10379",
        "person_id": "USER_010",
        "order_date": "2026-07-29",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      }
    ]
  },
  "USER_011": {
    "person_id": "USER_011",
    "total_items_purchased": 53,
    "total_unique_orders": 24,
    "date_range": "2026-02-04 to 2026-07-27",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Cleaning & Household",
      "Groceries & Staples",
      "Personal Care"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Bakery",
      "Snacks & Beverages",
      "Health & Pharma",
      "Pet Care",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Cleaning & Household": {
        "total_orders": 11,
        "avg_days_between_orders": 17.3
      },
      "Groceries & Staples": {
        "total_orders": 13,
        "avg_days_between_orders": 13.8
      },
      "Personal Care": {
        "total_orders": 19,
        "avg_days_between_orders": 9.2
      }
    },
    "category_recency": {
      "Cleaning & Household": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      },
      "Personal Care": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10380",
        "person_id": "USER_011",
        "order_date": "2026-02-04",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10381",
        "person_id": "USER_011",
        "order_date": "2026-02-11",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10381",
        "person_id": "USER_011",
        "order_date": "2026-02-11",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10382",
        "person_id": "USER_011",
        "order_date": "2026-02-19",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10382",
        "person_id": "USER_011",
        "order_date": "2026-02-19",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10382",
        "person_id": "USER_011",
        "order_date": "2026-02-19",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10383",
        "person_id": "USER_011",
        "order_date": "2026-02-27",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10383",
        "person_id": "USER_011",
        "order_date": "2026-02-27",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10384",
        "person_id": "USER_011",
        "order_date": "2026-03-06",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10385",
        "person_id": "USER_011",
        "order_date": "2026-03-15",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10385",
        "person_id": "USER_011",
        "order_date": "2026-03-15",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10385",
        "person_id": "USER_011",
        "order_date": "2026-03-15",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10386",
        "person_id": "USER_011",
        "order_date": "2026-03-21",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10387",
        "person_id": "USER_011",
        "order_date": "2026-03-29",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10387",
        "person_id": "USER_011",
        "order_date": "2026-03-29",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10387",
        "person_id": "USER_011",
        "order_date": "2026-03-29",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10388",
        "person_id": "USER_011",
        "order_date": "2026-04-07",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10389",
        "person_id": "USER_011",
        "order_date": "2026-04-15",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10389",
        "person_id": "USER_011",
        "order_date": "2026-04-15",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10390",
        "person_id": "USER_011",
        "order_date": "2026-04-24",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10390",
        "person_id": "USER_011",
        "order_date": "2026-04-24",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10390",
        "person_id": "USER_011",
        "order_date": "2026-04-24",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10391",
        "person_id": "USER_011",
        "order_date": "2026-04-30",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10391",
        "person_id": "USER_011",
        "order_date": "2026-04-30",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10391",
        "person_id": "USER_011",
        "order_date": "2026-04-30",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10392",
        "person_id": "USER_011",
        "order_date": "2026-05-09",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10392",
        "person_id": "USER_011",
        "order_date": "2026-05-09",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10392",
        "person_id": "USER_011",
        "order_date": "2026-05-09",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10393",
        "person_id": "USER_011",
        "order_date": "2026-05-15",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10394",
        "person_id": "USER_011",
        "order_date": "2026-05-22",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10395",
        "person_id": "USER_011",
        "order_date": "2026-05-29",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10395",
        "person_id": "USER_011",
        "order_date": "2026-05-29",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10395",
        "person_id": "USER_011",
        "order_date": "2026-05-29",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10396",
        "person_id": "USER_011",
        "order_date": "2026-06-07",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10396",
        "person_id": "USER_011",
        "order_date": "2026-06-07",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10396",
        "person_id": "USER_011",
        "order_date": "2026-06-07",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10397",
        "person_id": "USER_011",
        "order_date": "2026-06-14",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10397",
        "person_id": "USER_011",
        "order_date": "2026-06-14",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10398",
        "person_id": "USER_011",
        "order_date": "2026-06-22",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10398",
        "person_id": "USER_011",
        "order_date": "2026-06-22",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10398",
        "person_id": "USER_011",
        "order_date": "2026-06-22",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10399",
        "person_id": "USER_011",
        "order_date": "2026-06-28",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10399",
        "person_id": "USER_011",
        "order_date": "2026-06-28",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10400",
        "person_id": "USER_011",
        "order_date": "2026-07-05",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10401",
        "person_id": "USER_011",
        "order_date": "2026-07-13",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10401",
        "person_id": "USER_011",
        "order_date": "2026-07-13",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10401",
        "person_id": "USER_011",
        "order_date": "2026-07-13",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10402",
        "person_id": "USER_011",
        "order_date": "2026-07-20",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10402",
        "person_id": "USER_011",
        "order_date": "2026-07-20",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10402",
        "person_id": "USER_011",
        "order_date": "2026-07-20",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10403",
        "person_id": "USER_011",
        "order_date": "2026-07-27",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10403",
        "person_id": "USER_011",
        "order_date": "2026-07-27",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10403",
        "person_id": "USER_011",
        "order_date": "2026-07-27",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      }
    ]
  },
  "USER_012": {
    "person_id": "USER_012",
    "total_items_purchased": 122,
    "total_unique_orders": 57,
    "date_range": "2026-02-04 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Dairy & Milk",
      "Fruits & Vegetables"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Groceries & Staples",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 23,
        "avg_days_between_orders": 7.9
      },
      "Dairy & Milk": {
        "total_orders": 35,
        "avg_days_between_orders": 5.1
      },
      "Fruits & Vegetables": {
        "total_orders": 36,
        "avg_days_between_orders": 5.1
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10404",
        "person_id": "USER_012",
        "order_date": "2026-02-04",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10404",
        "person_id": "USER_012",
        "order_date": "2026-02-04",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10405",
        "person_id": "USER_012",
        "order_date": "2026-02-07",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10406",
        "person_id": "USER_012",
        "order_date": "2026-02-11",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10406",
        "person_id": "USER_012",
        "order_date": "2026-02-11",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10407",
        "person_id": "USER_012",
        "order_date": "2026-02-14",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10407",
        "person_id": "USER_012",
        "order_date": "2026-02-14",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10408",
        "person_id": "USER_012",
        "order_date": "2026-02-18",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10408",
        "person_id": "USER_012",
        "order_date": "2026-02-18",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10409",
        "person_id": "USER_012",
        "order_date": "2026-02-21",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10410",
        "person_id": "USER_012",
        "order_date": "2026-02-26",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10410",
        "person_id": "USER_012",
        "order_date": "2026-02-26",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10411",
        "person_id": "USER_012",
        "order_date": "2026-02-28",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10411",
        "person_id": "USER_012",
        "order_date": "2026-02-28",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10412",
        "person_id": "USER_012",
        "order_date": "2026-03-03",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10412",
        "person_id": "USER_012",
        "order_date": "2026-03-03",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10412",
        "person_id": "USER_012",
        "order_date": "2026-03-03",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10413",
        "person_id": "USER_012",
        "order_date": "2026-03-07",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10414",
        "person_id": "USER_012",
        "order_date": "2026-03-09",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10414",
        "person_id": "USER_012",
        "order_date": "2026-03-09",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10414",
        "person_id": "USER_012",
        "order_date": "2026-03-09",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10415",
        "person_id": "USER_012",
        "order_date": "2026-03-11",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10415",
        "person_id": "USER_012",
        "order_date": "2026-03-11",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10415",
        "person_id": "USER_012",
        "order_date": "2026-03-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10416",
        "person_id": "USER_012",
        "order_date": "2026-03-13",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10416",
        "person_id": "USER_012",
        "order_date": "2026-03-13",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10417",
        "person_id": "USER_012",
        "order_date": "2026-03-17",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10418",
        "person_id": "USER_012",
        "order_date": "2026-03-19",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10418",
        "person_id": "USER_012",
        "order_date": "2026-03-19",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10418",
        "person_id": "USER_012",
        "order_date": "2026-03-19",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10419",
        "person_id": "USER_012",
        "order_date": "2026-03-22",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10419",
        "person_id": "USER_012",
        "order_date": "2026-03-22",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10419",
        "person_id": "USER_012",
        "order_date": "2026-03-22",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10420",
        "person_id": "USER_012",
        "order_date": "2026-03-24",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10420",
        "person_id": "USER_012",
        "order_date": "2026-03-24",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10421",
        "person_id": "USER_012",
        "order_date": "2026-03-26",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10422",
        "person_id": "USER_012",
        "order_date": "2026-03-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10422",
        "person_id": "USER_012",
        "order_date": "2026-03-30",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10422",
        "person_id": "USER_012",
        "order_date": "2026-03-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10423",
        "person_id": "USER_012",
        "order_date": "2026-04-02",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10423",
        "person_id": "USER_012",
        "order_date": "2026-04-02",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10423",
        "person_id": "USER_012",
        "order_date": "2026-04-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10424",
        "person_id": "USER_012",
        "order_date": "2026-04-05",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10424",
        "person_id": "USER_012",
        "order_date": "2026-04-05",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10425",
        "person_id": "USER_012",
        "order_date": "2026-04-07",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10425",
        "person_id": "USER_012",
        "order_date": "2026-04-07",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10425",
        "person_id": "USER_012",
        "order_date": "2026-04-07",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10426",
        "person_id": "USER_012",
        "order_date": "2026-04-09",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10426",
        "person_id": "USER_012",
        "order_date": "2026-04-09",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10426",
        "person_id": "USER_012",
        "order_date": "2026-04-09",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10427",
        "person_id": "USER_012",
        "order_date": "2026-04-11",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10428",
        "person_id": "USER_012",
        "order_date": "2026-04-15",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10429",
        "person_id": "USER_012",
        "order_date": "2026-04-20",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10429",
        "person_id": "USER_012",
        "order_date": "2026-04-20",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10430",
        "person_id": "USER_012",
        "order_date": "2026-04-23",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10430",
        "person_id": "USER_012",
        "order_date": "2026-04-23",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10431",
        "person_id": "USER_012",
        "order_date": "2026-04-26",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10431",
        "person_id": "USER_012",
        "order_date": "2026-04-26",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10431",
        "person_id": "USER_012",
        "order_date": "2026-04-26",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10432",
        "person_id": "USER_012",
        "order_date": "2026-04-30",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10433",
        "person_id": "USER_012",
        "order_date": "2026-05-02",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10433",
        "person_id": "USER_012",
        "order_date": "2026-05-02",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10433",
        "person_id": "USER_012",
        "order_date": "2026-05-02",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10434",
        "person_id": "USER_012",
        "order_date": "2026-05-04",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10435",
        "person_id": "USER_012",
        "order_date": "2026-05-06",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10435",
        "person_id": "USER_012",
        "order_date": "2026-05-06",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10435",
        "person_id": "USER_012",
        "order_date": "2026-05-06",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10436",
        "person_id": "USER_012",
        "order_date": "2026-05-11",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10436",
        "person_id": "USER_012",
        "order_date": "2026-05-11",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10436",
        "person_id": "USER_012",
        "order_date": "2026-05-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10437",
        "person_id": "USER_012",
        "order_date": "2026-05-13",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10438",
        "person_id": "USER_012",
        "order_date": "2026-05-16",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10438",
        "person_id": "USER_012",
        "order_date": "2026-05-16",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10438",
        "person_id": "USER_012",
        "order_date": "2026-05-16",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10439",
        "person_id": "USER_012",
        "order_date": "2026-05-18",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10439",
        "person_id": "USER_012",
        "order_date": "2026-05-18",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10439",
        "person_id": "USER_012",
        "order_date": "2026-05-18",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10440",
        "person_id": "USER_012",
        "order_date": "2026-05-23",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10441",
        "person_id": "USER_012",
        "order_date": "2026-05-28",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10441",
        "person_id": "USER_012",
        "order_date": "2026-05-28",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10442",
        "person_id": "USER_012",
        "order_date": "2026-05-31",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10442",
        "person_id": "USER_012",
        "order_date": "2026-05-31",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10442",
        "person_id": "USER_012",
        "order_date": "2026-05-31",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10443",
        "person_id": "USER_012",
        "order_date": "2026-06-05",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10444",
        "person_id": "USER_012",
        "order_date": "2026-06-10",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10444",
        "person_id": "USER_012",
        "order_date": "2026-06-10",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10445",
        "person_id": "USER_012",
        "order_date": "2026-06-13",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10446",
        "person_id": "USER_012",
        "order_date": "2026-06-15",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10447",
        "person_id": "USER_012",
        "order_date": "2026-06-20",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10447",
        "person_id": "USER_012",
        "order_date": "2026-06-20",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10447",
        "person_id": "USER_012",
        "order_date": "2026-06-20",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10448",
        "person_id": "USER_012",
        "order_date": "2026-06-23",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10448",
        "person_id": "USER_012",
        "order_date": "2026-06-23",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10448",
        "person_id": "USER_012",
        "order_date": "2026-06-23",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10449",
        "person_id": "USER_012",
        "order_date": "2026-06-27",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10450",
        "person_id": "USER_012",
        "order_date": "2026-07-02",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10450",
        "person_id": "USER_012",
        "order_date": "2026-07-02",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10451",
        "person_id": "USER_012",
        "order_date": "2026-07-06",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10451",
        "person_id": "USER_012",
        "order_date": "2026-07-06",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10451",
        "person_id": "USER_012",
        "order_date": "2026-07-06",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10452",
        "person_id": "USER_012",
        "order_date": "2026-07-08",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10452",
        "person_id": "USER_012",
        "order_date": "2026-07-08",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10452",
        "person_id": "USER_012",
        "order_date": "2026-07-08",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10453",
        "person_id": "USER_012",
        "order_date": "2026-07-12",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10453",
        "person_id": "USER_012",
        "order_date": "2026-07-12",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10454",
        "person_id": "USER_012",
        "order_date": "2026-07-15",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10454",
        "person_id": "USER_012",
        "order_date": "2026-07-15",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10455",
        "person_id": "USER_012",
        "order_date": "2026-07-17",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10455",
        "person_id": "USER_012",
        "order_date": "2026-07-17",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10456",
        "person_id": "USER_012",
        "order_date": "2026-07-20",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10456",
        "person_id": "USER_012",
        "order_date": "2026-07-20",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10456",
        "person_id": "USER_012",
        "order_date": "2026-07-20",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10457",
        "person_id": "USER_012",
        "order_date": "2026-07-23",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10458",
        "person_id": "USER_012",
        "order_date": "2026-07-25",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10458",
        "person_id": "USER_012",
        "order_date": "2026-07-25",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10458",
        "person_id": "USER_012",
        "order_date": "2026-07-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10459",
        "person_id": "USER_012",
        "order_date": "2026-07-28",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10459",
        "person_id": "USER_012",
        "order_date": "2026-07-28",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10459",
        "person_id": "USER_012",
        "order_date": "2026-07-28",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10460",
        "person_id": "USER_012",
        "order_date": "2026-08-01",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10460",
        "person_id": "USER_012",
        "order_date": "2026-08-01",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10460",
        "person_id": "USER_012",
        "order_date": "2026-08-01",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      }
    ]
  },
  "USER_013": {
    "person_id": "USER_013",
    "total_items_purchased": 90,
    "total_unique_orders": 41,
    "date_range": "2026-02-03 to 2026-07-31",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Personal Care",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Groceries & Staples",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 27,
        "avg_days_between_orders": 6.5
      },
      "Personal Care": {
        "total_orders": 15,
        "avg_days_between_orders": 12.0
      },
      "Snacks & Beverages": {
        "total_orders": 22,
        "avg_days_between_orders": 8.2
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-07-23",
        "days_since_last_order": 10,
        "status": "Regular Reorder"
      },
      "Personal Care": {
        "last_order_date": "2026-07-26",
        "days_since_last_order": 7,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-31",
        "days_since_last_order": 2,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10461",
        "person_id": "USER_013",
        "order_date": "2026-02-03",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10461",
        "person_id": "USER_013",
        "order_date": "2026-02-03",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10462",
        "person_id": "USER_013",
        "order_date": "2026-02-08",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10462",
        "person_id": "USER_013",
        "order_date": "2026-02-08",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10463",
        "person_id": "USER_013",
        "order_date": "2026-02-14",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10464",
        "person_id": "USER_013",
        "order_date": "2026-02-18",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10464",
        "person_id": "USER_013",
        "order_date": "2026-02-18",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10465",
        "person_id": "USER_013",
        "order_date": "2026-02-22",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10466",
        "person_id": "USER_013",
        "order_date": "2026-02-28",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10466",
        "person_id": "USER_013",
        "order_date": "2026-02-28",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10466",
        "person_id": "USER_013",
        "order_date": "2026-02-28",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10467",
        "person_id": "USER_013",
        "order_date": "2026-03-05",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10467",
        "person_id": "USER_013",
        "order_date": "2026-03-05",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10468",
        "person_id": "USER_013",
        "order_date": "2026-03-09",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10468",
        "person_id": "USER_013",
        "order_date": "2026-03-09",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10468",
        "person_id": "USER_013",
        "order_date": "2026-03-09",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10469",
        "person_id": "USER_013",
        "order_date": "2026-03-14",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10469",
        "person_id": "USER_013",
        "order_date": "2026-03-14",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10469",
        "person_id": "USER_013",
        "order_date": "2026-03-14",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10470",
        "person_id": "USER_013",
        "order_date": "2026-03-19",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10470",
        "person_id": "USER_013",
        "order_date": "2026-03-19",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10470",
        "person_id": "USER_013",
        "order_date": "2026-03-19",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10471",
        "person_id": "USER_013",
        "order_date": "2026-03-22",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10471",
        "person_id": "USER_013",
        "order_date": "2026-03-22",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10472",
        "person_id": "USER_013",
        "order_date": "2026-03-26",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10472",
        "person_id": "USER_013",
        "order_date": "2026-03-26",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10472",
        "person_id": "USER_013",
        "order_date": "2026-03-26",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10473",
        "person_id": "USER_013",
        "order_date": "2026-03-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10473",
        "person_id": "USER_013",
        "order_date": "2026-03-30",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10473",
        "person_id": "USER_013",
        "order_date": "2026-03-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10474",
        "person_id": "USER_013",
        "order_date": "2026-04-03",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10474",
        "person_id": "USER_013",
        "order_date": "2026-04-03",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10475",
        "person_id": "USER_013",
        "order_date": "2026-04-08",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10476",
        "person_id": "USER_013",
        "order_date": "2026-04-13",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10477",
        "person_id": "USER_013",
        "order_date": "2026-04-17",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10477",
        "person_id": "USER_013",
        "order_date": "2026-04-17",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10477",
        "person_id": "USER_013",
        "order_date": "2026-04-17",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10478",
        "person_id": "USER_013",
        "order_date": "2026-04-20",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10479",
        "person_id": "USER_013",
        "order_date": "2026-04-25",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10479",
        "person_id": "USER_013",
        "order_date": "2026-04-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10479",
        "person_id": "USER_013",
        "order_date": "2026-04-25",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10480",
        "person_id": "USER_013",
        "order_date": "2026-04-29",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10481",
        "person_id": "USER_013",
        "order_date": "2026-05-05",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10481",
        "person_id": "USER_013",
        "order_date": "2026-05-05",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10482",
        "person_id": "USER_013",
        "order_date": "2026-05-09",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10483",
        "person_id": "USER_013",
        "order_date": "2026-05-13",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10484",
        "person_id": "USER_013",
        "order_date": "2026-05-16",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10484",
        "person_id": "USER_013",
        "order_date": "2026-05-16",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10484",
        "person_id": "USER_013",
        "order_date": "2026-05-16",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10485",
        "person_id": "USER_013",
        "order_date": "2026-05-19",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10485",
        "person_id": "USER_013",
        "order_date": "2026-05-19",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10485",
        "person_id": "USER_013",
        "order_date": "2026-05-19",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10486",
        "person_id": "USER_013",
        "order_date": "2026-05-25",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10486",
        "person_id": "USER_013",
        "order_date": "2026-05-25",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10487",
        "person_id": "USER_013",
        "order_date": "2026-05-29",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10487",
        "person_id": "USER_013",
        "order_date": "2026-05-29",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10488",
        "person_id": "USER_013",
        "order_date": "2026-06-03",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10488",
        "person_id": "USER_013",
        "order_date": "2026-06-03",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10488",
        "person_id": "USER_013",
        "order_date": "2026-06-03",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10489",
        "person_id": "USER_013",
        "order_date": "2026-06-08",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10490",
        "person_id": "USER_013",
        "order_date": "2026-06-12",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10490",
        "person_id": "USER_013",
        "order_date": "2026-06-12",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10490",
        "person_id": "USER_013",
        "order_date": "2026-06-12",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10491",
        "person_id": "USER_013",
        "order_date": "2026-06-15",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10491",
        "person_id": "USER_013",
        "order_date": "2026-06-15",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10491",
        "person_id": "USER_013",
        "order_date": "2026-06-15",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10492",
        "person_id": "USER_013",
        "order_date": "2026-06-19",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10492",
        "person_id": "USER_013",
        "order_date": "2026-06-19",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10492",
        "person_id": "USER_013",
        "order_date": "2026-06-19",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10493",
        "person_id": "USER_013",
        "order_date": "2026-06-25",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10494",
        "person_id": "USER_013",
        "order_date": "2026-06-28",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10494",
        "person_id": "USER_013",
        "order_date": "2026-06-28",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10495",
        "person_id": "USER_013",
        "order_date": "2026-07-03",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10495",
        "person_id": "USER_013",
        "order_date": "2026-07-03",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10495",
        "person_id": "USER_013",
        "order_date": "2026-07-03",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10496",
        "person_id": "USER_013",
        "order_date": "2026-07-06",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10496",
        "person_id": "USER_013",
        "order_date": "2026-07-06",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10496",
        "person_id": "USER_013",
        "order_date": "2026-07-06",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10497",
        "person_id": "USER_013",
        "order_date": "2026-07-12",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10497",
        "person_id": "USER_013",
        "order_date": "2026-07-12",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10497",
        "person_id": "USER_013",
        "order_date": "2026-07-12",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10498",
        "person_id": "USER_013",
        "order_date": "2026-07-18",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10498",
        "person_id": "USER_013",
        "order_date": "2026-07-18",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10498",
        "person_id": "USER_013",
        "order_date": "2026-07-18",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10499",
        "person_id": "USER_013",
        "order_date": "2026-07-23",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10499",
        "person_id": "USER_013",
        "order_date": "2026-07-23",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10499",
        "person_id": "USER_013",
        "order_date": "2026-07-23",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10500",
        "person_id": "USER_013",
        "order_date": "2026-07-26",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10500",
        "person_id": "USER_013",
        "order_date": "2026-07-26",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10501",
        "person_id": "USER_013",
        "order_date": "2026-07-31",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      }
    ]
  },
  "USER_014": {
    "person_id": "USER_014",
    "total_items_purchased": 78,
    "total_unique_orders": 40,
    "date_range": "2026-02-02 to 2026-07-30",
    "purchased_categories_count": 4,
    "purchased_categories": [
      "Cleaning & Household",
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Groceries & Staples"
    ],
    "never_touched_categories_count": 5,
    "never_touched_categories": [
      "Bakery",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Pet Care"
    ],
    "category_reorder_frequency": {
      "Cleaning & Household": {
        "total_orders": 10,
        "avg_days_between_orders": 19.8
      },
      "Dairy & Milk": {
        "total_orders": 22,
        "avg_days_between_orders": 8.5
      },
      "Fruits & Vegetables": {
        "total_orders": 19,
        "avg_days_between_orders": 9.1
      },
      "Groceries & Staples": {
        "total_orders": 18,
        "avg_days_between_orders": 9.6
      }
    },
    "category_recency": {
      "Cleaning & Household": {
        "last_order_date": "2026-07-30",
        "days_since_last_order": 3,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-30",
        "days_since_last_order": 3,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-18",
        "days_since_last_order": 15,
        "status": "Occasional Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-24",
        "days_since_last_order": 9,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10502",
        "person_id": "USER_014",
        "order_date": "2026-02-02",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10502",
        "person_id": "USER_014",
        "order_date": "2026-02-02",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10503",
        "person_id": "USER_014",
        "order_date": "2026-02-05",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10503",
        "person_id": "USER_014",
        "order_date": "2026-02-05",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10504",
        "person_id": "USER_014",
        "order_date": "2026-02-08",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10504",
        "person_id": "USER_014",
        "order_date": "2026-02-08",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10505",
        "person_id": "USER_014",
        "order_date": "2026-02-11",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10505",
        "person_id": "USER_014",
        "order_date": "2026-02-11",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10505",
        "person_id": "USER_014",
        "order_date": "2026-02-11",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10506",
        "person_id": "USER_014",
        "order_date": "2026-02-16",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10507",
        "person_id": "USER_014",
        "order_date": "2026-02-22",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10507",
        "person_id": "USER_014",
        "order_date": "2026-02-22",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10508",
        "person_id": "USER_014",
        "order_date": "2026-02-28",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10508",
        "person_id": "USER_014",
        "order_date": "2026-02-28",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10509",
        "person_id": "USER_014",
        "order_date": "2026-03-03",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10510",
        "person_id": "USER_014",
        "order_date": "2026-03-07",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10510",
        "person_id": "USER_014",
        "order_date": "2026-03-07",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10511",
        "person_id": "USER_014",
        "order_date": "2026-03-11",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10511",
        "person_id": "USER_014",
        "order_date": "2026-03-11",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10512",
        "person_id": "USER_014",
        "order_date": "2026-03-14",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10513",
        "person_id": "USER_014",
        "order_date": "2026-03-19",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10513",
        "person_id": "USER_014",
        "order_date": "2026-03-19",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10513",
        "person_id": "USER_014",
        "order_date": "2026-03-19",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10514",
        "person_id": "USER_014",
        "order_date": "2026-03-25",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10514",
        "person_id": "USER_014",
        "order_date": "2026-03-25",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10514",
        "person_id": "USER_014",
        "order_date": "2026-03-25",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10515",
        "person_id": "USER_014",
        "order_date": "2026-03-30",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10516",
        "person_id": "USER_014",
        "order_date": "2026-04-04",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10516",
        "person_id": "USER_014",
        "order_date": "2026-04-04",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10516",
        "person_id": "USER_014",
        "order_date": "2026-04-04",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10517",
        "person_id": "USER_014",
        "order_date": "2026-04-07",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10518",
        "person_id": "USER_014",
        "order_date": "2026-04-10",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10519",
        "person_id": "USER_014",
        "order_date": "2026-04-16",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10519",
        "person_id": "USER_014",
        "order_date": "2026-04-16",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10520",
        "person_id": "USER_014",
        "order_date": "2026-04-21",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10521",
        "person_id": "USER_014",
        "order_date": "2026-04-26",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10522",
        "person_id": "USER_014",
        "order_date": "2026-05-02",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10522",
        "person_id": "USER_014",
        "order_date": "2026-05-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10522",
        "person_id": "USER_014",
        "order_date": "2026-05-02",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10523",
        "person_id": "USER_014",
        "order_date": "2026-05-06",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10523",
        "person_id": "USER_014",
        "order_date": "2026-05-06",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10523",
        "person_id": "USER_014",
        "order_date": "2026-05-06",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10524",
        "person_id": "USER_014",
        "order_date": "2026-05-11",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10525",
        "person_id": "USER_014",
        "order_date": "2026-05-16",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10526",
        "person_id": "USER_014",
        "order_date": "2026-05-21",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10526",
        "person_id": "USER_014",
        "order_date": "2026-05-21",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10527",
        "person_id": "USER_014",
        "order_date": "2026-05-24",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10527",
        "person_id": "USER_014",
        "order_date": "2026-05-24",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10527",
        "person_id": "USER_014",
        "order_date": "2026-05-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10528",
        "person_id": "USER_014",
        "order_date": "2026-05-30",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10528",
        "person_id": "USER_014",
        "order_date": "2026-05-30",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10528",
        "person_id": "USER_014",
        "order_date": "2026-05-30",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10529",
        "person_id": "USER_014",
        "order_date": "2026-06-03",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10529",
        "person_id": "USER_014",
        "order_date": "2026-06-03",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10529",
        "person_id": "USER_014",
        "order_date": "2026-06-03",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10530",
        "person_id": "USER_014",
        "order_date": "2026-06-09",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10531",
        "person_id": "USER_014",
        "order_date": "2026-06-12",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10531",
        "person_id": "USER_014",
        "order_date": "2026-06-12",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10531",
        "person_id": "USER_014",
        "order_date": "2026-06-12",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10532",
        "person_id": "USER_014",
        "order_date": "2026-06-17",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10532",
        "person_id": "USER_014",
        "order_date": "2026-06-17",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10533",
        "person_id": "USER_014",
        "order_date": "2026-06-21",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10533",
        "person_id": "USER_014",
        "order_date": "2026-06-21",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10534",
        "person_id": "USER_014",
        "order_date": "2026-06-27",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10534",
        "person_id": "USER_014",
        "order_date": "2026-06-27",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10535",
        "person_id": "USER_014",
        "order_date": "2026-06-30",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10535",
        "person_id": "USER_014",
        "order_date": "2026-06-30",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10536",
        "person_id": "USER_014",
        "order_date": "2026-07-05",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10537",
        "person_id": "USER_014",
        "order_date": "2026-07-09",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10537",
        "person_id": "USER_014",
        "order_date": "2026-07-09",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10538",
        "person_id": "USER_014",
        "order_date": "2026-07-13",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10539",
        "person_id": "USER_014",
        "order_date": "2026-07-18",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10539",
        "person_id": "USER_014",
        "order_date": "2026-07-18",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10539",
        "person_id": "USER_014",
        "order_date": "2026-07-18",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10540",
        "person_id": "USER_014",
        "order_date": "2026-07-24",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10540",
        "person_id": "USER_014",
        "order_date": "2026-07-24",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10541",
        "person_id": "USER_014",
        "order_date": "2026-07-30",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10541",
        "person_id": "USER_014",
        "order_date": "2026-07-30",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      }
    ]
  },
  "USER_015": {
    "person_id": "USER_015",
    "total_items_purchased": 73,
    "total_unique_orders": 36,
    "date_range": "2026-02-02 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Dairy & Milk",
      "Health & Pharma",
      "Pet Care"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Groceries & Staples",
      "Snacks & Beverages",
      "Personal Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 14,
        "avg_days_between_orders": 11.2
      },
      "Health & Pharma": {
        "total_orders": 23,
        "avg_days_between_orders": 7.7
      },
      "Pet Care": {
        "total_orders": 21,
        "avg_days_between_orders": 8.4
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-07-03",
        "days_since_last_order": 30,
        "status": "Occasional Reorder"
      },
      "Health & Pharma": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Pet Care": {
        "last_order_date": "2026-07-20",
        "days_since_last_order": 13,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10542",
        "person_id": "USER_015",
        "order_date": "2026-02-02",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10543",
        "person_id": "USER_015",
        "order_date": "2026-02-08",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10543",
        "person_id": "USER_015",
        "order_date": "2026-02-08",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10544",
        "person_id": "USER_015",
        "order_date": "2026-02-13",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10544",
        "person_id": "USER_015",
        "order_date": "2026-02-13",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10545",
        "person_id": "USER_015",
        "order_date": "2026-02-17",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10545",
        "person_id": "USER_015",
        "order_date": "2026-02-17",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10546",
        "person_id": "USER_015",
        "order_date": "2026-02-22",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10546",
        "person_id": "USER_015",
        "order_date": "2026-02-22",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10546",
        "person_id": "USER_015",
        "order_date": "2026-02-22",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10547",
        "person_id": "USER_015",
        "order_date": "2026-03-01",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10547",
        "person_id": "USER_015",
        "order_date": "2026-03-01",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10548",
        "person_id": "USER_015",
        "order_date": "2026-03-06",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10548",
        "person_id": "USER_015",
        "order_date": "2026-03-06",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10548",
        "person_id": "USER_015",
        "order_date": "2026-03-06",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10549",
        "person_id": "USER_015",
        "order_date": "2026-03-12",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10549",
        "person_id": "USER_015",
        "order_date": "2026-03-12",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10549",
        "person_id": "USER_015",
        "order_date": "2026-03-12",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10550",
        "person_id": "USER_015",
        "order_date": "2026-03-16",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10550",
        "person_id": "USER_015",
        "order_date": "2026-03-16",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10550",
        "person_id": "USER_015",
        "order_date": "2026-03-16",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10551",
        "person_id": "USER_015",
        "order_date": "2026-03-22",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10551",
        "person_id": "USER_015",
        "order_date": "2026-03-22",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10551",
        "person_id": "USER_015",
        "order_date": "2026-03-22",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10552",
        "person_id": "USER_015",
        "order_date": "2026-03-27",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10552",
        "person_id": "USER_015",
        "order_date": "2026-03-27",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10552",
        "person_id": "USER_015",
        "order_date": "2026-03-27",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10553",
        "person_id": "USER_015",
        "order_date": "2026-04-01",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10553",
        "person_id": "USER_015",
        "order_date": "2026-04-01",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10554",
        "person_id": "USER_015",
        "order_date": "2026-04-05",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10554",
        "person_id": "USER_015",
        "order_date": "2026-04-05",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10555",
        "person_id": "USER_015",
        "order_date": "2026-04-10",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10556",
        "person_id": "USER_015",
        "order_date": "2026-04-14",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10556",
        "person_id": "USER_015",
        "order_date": "2026-04-14",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10557",
        "person_id": "USER_015",
        "order_date": "2026-04-18",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10558",
        "person_id": "USER_015",
        "order_date": "2026-04-23",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10558",
        "person_id": "USER_015",
        "order_date": "2026-04-23",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10559",
        "person_id": "USER_015",
        "order_date": "2026-04-28",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10559",
        "person_id": "USER_015",
        "order_date": "2026-04-28",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10560",
        "person_id": "USER_015",
        "order_date": "2026-05-03",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10561",
        "person_id": "USER_015",
        "order_date": "2026-05-08",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10562",
        "person_id": "USER_015",
        "order_date": "2026-05-12",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10563",
        "person_id": "USER_015",
        "order_date": "2026-05-18",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10563",
        "person_id": "USER_015",
        "order_date": "2026-05-18",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10564",
        "person_id": "USER_015",
        "order_date": "2026-05-25",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10565",
        "person_id": "USER_015",
        "order_date": "2026-05-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10566",
        "person_id": "USER_015",
        "order_date": "2026-06-04",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10566",
        "person_id": "USER_015",
        "order_date": "2026-06-04",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10566",
        "person_id": "USER_015",
        "order_date": "2026-06-04",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10567",
        "person_id": "USER_015",
        "order_date": "2026-06-10",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10567",
        "person_id": "USER_015",
        "order_date": "2026-06-10",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10567",
        "person_id": "USER_015",
        "order_date": "2026-06-10",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10568",
        "person_id": "USER_015",
        "order_date": "2026-06-15",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10568",
        "person_id": "USER_015",
        "order_date": "2026-06-15",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10569",
        "person_id": "USER_015",
        "order_date": "2026-06-20",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10570",
        "person_id": "USER_015",
        "order_date": "2026-06-24",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10570",
        "person_id": "USER_015",
        "order_date": "2026-06-24",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10570",
        "person_id": "USER_015",
        "order_date": "2026-06-24",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10571",
        "person_id": "USER_015",
        "order_date": "2026-06-28",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10572",
        "person_id": "USER_015",
        "order_date": "2026-07-03",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10572",
        "person_id": "USER_015",
        "order_date": "2026-07-03",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10572",
        "person_id": "USER_015",
        "order_date": "2026-07-03",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10573",
        "person_id": "USER_015",
        "order_date": "2026-07-07",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10573",
        "person_id": "USER_015",
        "order_date": "2026-07-07",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10573",
        "person_id": "USER_015",
        "order_date": "2026-07-07",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10574",
        "person_id": "USER_015",
        "order_date": "2026-07-14",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10574",
        "person_id": "USER_015",
        "order_date": "2026-07-14",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10574",
        "person_id": "USER_015",
        "order_date": "2026-07-14",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10575",
        "person_id": "USER_015",
        "order_date": "2026-07-20",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10575",
        "person_id": "USER_015",
        "order_date": "2026-07-20",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10576",
        "person_id": "USER_015",
        "order_date": "2026-07-27",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10577",
        "person_id": "USER_015",
        "order_date": "2026-08-01",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10577",
        "person_id": "USER_015",
        "order_date": "2026-08-01",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      }
    ]
  },
  "USER_016": {
    "person_id": "USER_016",
    "total_items_purchased": 58,
    "total_unique_orders": 30,
    "date_range": "2026-02-03 to 2026-08-01",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Personal Care",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Groceries & Staples",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 15,
        "avg_days_between_orders": 12.8
      },
      "Personal Care": {
        "total_orders": 9,
        "avg_days_between_orders": 20.5
      },
      "Snacks & Beverages": {
        "total_orders": 16,
        "avg_days_between_orders": 11.3
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Personal Care": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-22",
        "days_since_last_order": 11,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10578",
        "person_id": "USER_016",
        "order_date": "2026-02-03",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10578",
        "person_id": "USER_016",
        "order_date": "2026-02-03",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10579",
        "person_id": "USER_016",
        "order_date": "2026-02-08",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10580",
        "person_id": "USER_016",
        "order_date": "2026-02-13",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10581",
        "person_id": "USER_016",
        "order_date": "2026-02-20",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10581",
        "person_id": "USER_016",
        "order_date": "2026-02-20",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10581",
        "person_id": "USER_016",
        "order_date": "2026-02-20",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10582",
        "person_id": "USER_016",
        "order_date": "2026-02-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10582",
        "person_id": "USER_016",
        "order_date": "2026-02-25",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10582",
        "person_id": "USER_016",
        "order_date": "2026-02-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10583",
        "person_id": "USER_016",
        "order_date": "2026-03-02",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10584",
        "person_id": "USER_016",
        "order_date": "2026-03-09",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10584",
        "person_id": "USER_016",
        "order_date": "2026-03-09",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10585",
        "person_id": "USER_016",
        "order_date": "2026-03-15",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10585",
        "person_id": "USER_016",
        "order_date": "2026-03-15",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10586",
        "person_id": "USER_016",
        "order_date": "2026-03-21",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10586",
        "person_id": "USER_016",
        "order_date": "2026-03-21",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10586",
        "person_id": "USER_016",
        "order_date": "2026-03-21",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10587",
        "person_id": "USER_016",
        "order_date": "2026-03-26",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10588",
        "person_id": "USER_016",
        "order_date": "2026-04-03",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10588",
        "person_id": "USER_016",
        "order_date": "2026-04-03",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10588",
        "person_id": "USER_016",
        "order_date": "2026-04-03",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10589",
        "person_id": "USER_016",
        "order_date": "2026-04-08",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10590",
        "person_id": "USER_016",
        "order_date": "2026-04-15",
        "product_name": "Colgate MaxFresh Toothpaste (150g)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 115,
        "brand": "Colgate"
      },
      {
        "order_id": "ORD_10590",
        "person_id": "USER_016",
        "order_date": "2026-04-15",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 2,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10591",
        "person_id": "USER_016",
        "order_date": "2026-04-21",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10591",
        "person_id": "USER_016",
        "order_date": "2026-04-21",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10592",
        "person_id": "USER_016",
        "order_date": "2026-04-27",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10592",
        "person_id": "USER_016",
        "order_date": "2026-04-27",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10592",
        "person_id": "USER_016",
        "order_date": "2026-04-27",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10593",
        "person_id": "USER_016",
        "order_date": "2026-05-05",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10593",
        "person_id": "USER_016",
        "order_date": "2026-05-05",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10593",
        "person_id": "USER_016",
        "order_date": "2026-05-05",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10594",
        "person_id": "USER_016",
        "order_date": "2026-05-12",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10595",
        "person_id": "USER_016",
        "order_date": "2026-05-20",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10595",
        "person_id": "USER_016",
        "order_date": "2026-05-20",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10596",
        "person_id": "USER_016",
        "order_date": "2026-05-26",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10596",
        "person_id": "USER_016",
        "order_date": "2026-05-26",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10596",
        "person_id": "USER_016",
        "order_date": "2026-05-26",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10597",
        "person_id": "USER_016",
        "order_date": "2026-06-03",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10598",
        "person_id": "USER_016",
        "order_date": "2026-06-11",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10598",
        "person_id": "USER_016",
        "order_date": "2026-06-11",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10599",
        "person_id": "USER_016",
        "order_date": "2026-06-19",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10599",
        "person_id": "USER_016",
        "order_date": "2026-06-19",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10599",
        "person_id": "USER_016",
        "order_date": "2026-06-19",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10600",
        "person_id": "USER_016",
        "order_date": "2026-06-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10600",
        "person_id": "USER_016",
        "order_date": "2026-06-24",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10601",
        "person_id": "USER_016",
        "order_date": "2026-06-29",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10601",
        "person_id": "USER_016",
        "order_date": "2026-06-29",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10602",
        "person_id": "USER_016",
        "order_date": "2026-07-07",
        "product_name": "Dettol Original Bathing Soap Bar",
        "category": "Personal Care",
        "quantity": 1,
        "price": 42,
        "brand": "Dettol"
      },
      {
        "order_id": "ORD_10602",
        "person_id": "USER_016",
        "order_date": "2026-07-07",
        "product_name": "Nivea Soft Light Moisturiser (100ml)",
        "category": "Personal Care",
        "quantity": 2,
        "price": 195,
        "brand": "Nivea"
      },
      {
        "order_id": "ORD_10602",
        "person_id": "USER_016",
        "order_date": "2026-07-07",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10603",
        "person_id": "USER_016",
        "order_date": "2026-07-12",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10604",
        "person_id": "USER_016",
        "order_date": "2026-07-17",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10605",
        "person_id": "USER_016",
        "order_date": "2026-07-22",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10606",
        "person_id": "USER_016",
        "order_date": "2026-07-27",
        "product_name": "Dove Intense Repair Shampoo (180ml)",
        "category": "Personal Care",
        "quantity": 1,
        "price": 180,
        "brand": "Dove"
      },
      {
        "order_id": "ORD_10607",
        "person_id": "USER_016",
        "order_date": "2026-08-01",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10607",
        "person_id": "USER_016",
        "order_date": "2026-08-01",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      }
    ]
  },
  "USER_017": {
    "person_id": "USER_017",
    "total_items_purchased": 61,
    "total_unique_orders": 34,
    "date_range": "2026-02-02 to 2026-07-27",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Groceries & Staples"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 22,
        "avg_days_between_orders": 8.0
      },
      "Fruits & Vegetables": {
        "total_orders": 16,
        "avg_days_between_orders": 10.9
      },
      "Groceries & Staples": {
        "total_orders": 15,
        "avg_days_between_orders": 11.7
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-16",
        "days_since_last_order": 17,
        "status": "Occasional Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-27",
        "days_since_last_order": 6,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10608",
        "person_id": "USER_017",
        "order_date": "2026-02-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10609",
        "person_id": "USER_017",
        "order_date": "2026-02-09",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10609",
        "person_id": "USER_017",
        "order_date": "2026-02-09",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10610",
        "person_id": "USER_017",
        "order_date": "2026-02-13",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10610",
        "person_id": "USER_017",
        "order_date": "2026-02-13",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10611",
        "person_id": "USER_017",
        "order_date": "2026-02-18",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10612",
        "person_id": "USER_017",
        "order_date": "2026-02-25",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10613",
        "person_id": "USER_017",
        "order_date": "2026-03-03",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10613",
        "person_id": "USER_017",
        "order_date": "2026-03-03",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10614",
        "person_id": "USER_017",
        "order_date": "2026-03-10",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10615",
        "person_id": "USER_017",
        "order_date": "2026-03-17",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10615",
        "person_id": "USER_017",
        "order_date": "2026-03-17",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10615",
        "person_id": "USER_017",
        "order_date": "2026-03-17",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10616",
        "person_id": "USER_017",
        "order_date": "2026-03-22",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10616",
        "person_id": "USER_017",
        "order_date": "2026-03-22",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10617",
        "person_id": "USER_017",
        "order_date": "2026-03-27",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10618",
        "person_id": "USER_017",
        "order_date": "2026-04-02",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10618",
        "person_id": "USER_017",
        "order_date": "2026-04-02",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10619",
        "person_id": "USER_017",
        "order_date": "2026-04-07",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10620",
        "person_id": "USER_017",
        "order_date": "2026-04-14",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10620",
        "person_id": "USER_017",
        "order_date": "2026-04-14",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10620",
        "person_id": "USER_017",
        "order_date": "2026-04-14",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10621",
        "person_id": "USER_017",
        "order_date": "2026-04-19",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10622",
        "person_id": "USER_017",
        "order_date": "2026-04-24",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10623",
        "person_id": "USER_017",
        "order_date": "2026-04-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10624",
        "person_id": "USER_017",
        "order_date": "2026-05-05",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10624",
        "person_id": "USER_017",
        "order_date": "2026-05-05",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10625",
        "person_id": "USER_017",
        "order_date": "2026-05-10",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10625",
        "person_id": "USER_017",
        "order_date": "2026-05-10",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10626",
        "person_id": "USER_017",
        "order_date": "2026-05-15",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10627",
        "person_id": "USER_017",
        "order_date": "2026-05-22",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10627",
        "person_id": "USER_017",
        "order_date": "2026-05-22",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10628",
        "person_id": "USER_017",
        "order_date": "2026-05-26",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10628",
        "person_id": "USER_017",
        "order_date": "2026-05-26",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10629",
        "person_id": "USER_017",
        "order_date": "2026-06-02",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10629",
        "person_id": "USER_017",
        "order_date": "2026-06-02",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10630",
        "person_id": "USER_017",
        "order_date": "2026-06-07",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10630",
        "person_id": "USER_017",
        "order_date": "2026-06-07",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10631",
        "person_id": "USER_017",
        "order_date": "2026-06-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10631",
        "person_id": "USER_017",
        "order_date": "2026-06-11",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10632",
        "person_id": "USER_017",
        "order_date": "2026-06-15",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10632",
        "person_id": "USER_017",
        "order_date": "2026-06-15",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10632",
        "person_id": "USER_017",
        "order_date": "2026-06-15",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10633",
        "person_id": "USER_017",
        "order_date": "2026-06-19",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10633",
        "person_id": "USER_017",
        "order_date": "2026-06-19",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10633",
        "person_id": "USER_017",
        "order_date": "2026-06-19",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10634",
        "person_id": "USER_017",
        "order_date": "2026-06-23",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10634",
        "person_id": "USER_017",
        "order_date": "2026-06-23",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10634",
        "person_id": "USER_017",
        "order_date": "2026-06-23",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10635",
        "person_id": "USER_017",
        "order_date": "2026-06-29",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10635",
        "person_id": "USER_017",
        "order_date": "2026-06-29",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10636",
        "person_id": "USER_017",
        "order_date": "2026-07-03",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10636",
        "person_id": "USER_017",
        "order_date": "2026-07-03",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10637",
        "person_id": "USER_017",
        "order_date": "2026-07-07",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10638",
        "person_id": "USER_017",
        "order_date": "2026-07-11",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10639",
        "person_id": "USER_017",
        "order_date": "2026-07-16",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10639",
        "person_id": "USER_017",
        "order_date": "2026-07-16",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10639",
        "person_id": "USER_017",
        "order_date": "2026-07-16",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10640",
        "person_id": "USER_017",
        "order_date": "2026-07-21",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10641",
        "person_id": "USER_017",
        "order_date": "2026-07-27",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10641",
        "person_id": "USER_017",
        "order_date": "2026-07-27",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      }
    ]
  },
  "USER_018": {
    "person_id": "USER_018",
    "total_items_purchased": 86,
    "total_unique_orders": 41,
    "date_range": "2026-02-02 to 2026-07-29",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Dairy & Milk",
      "Pet Care",
      "Snacks & Beverages"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Bakery",
      "Groceries & Staples",
      "Personal Care",
      "Health & Pharma",
      "Cleaning & Household",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Dairy & Milk": {
        "total_orders": 17,
        "avg_days_between_orders": 8.4
      },
      "Pet Care": {
        "total_orders": 24,
        "avg_days_between_orders": 7.7
      },
      "Snacks & Beverages": {
        "total_orders": 25,
        "avg_days_between_orders": 6.8
      }
    },
    "category_recency": {
      "Dairy & Milk": {
        "last_order_date": "2026-06-21",
        "days_since_last_order": 42,
        "status": "Recent Purchase"
      },
      "Pet Care": {
        "last_order_date": "2026-07-29",
        "days_since_last_order": 4,
        "status": "Regular Reorder"
      },
      "Snacks & Beverages": {
        "last_order_date": "2026-07-29",
        "days_since_last_order": 4,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10642",
        "person_id": "USER_018",
        "order_date": "2026-02-02",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10642",
        "person_id": "USER_018",
        "order_date": "2026-02-02",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10643",
        "person_id": "USER_018",
        "order_date": "2026-02-07",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10644",
        "person_id": "USER_018",
        "order_date": "2026-02-11",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10645",
        "person_id": "USER_018",
        "order_date": "2026-02-17",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10645",
        "person_id": "USER_018",
        "order_date": "2026-02-17",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10646",
        "person_id": "USER_018",
        "order_date": "2026-02-23",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10646",
        "person_id": "USER_018",
        "order_date": "2026-02-23",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10646",
        "person_id": "USER_018",
        "order_date": "2026-02-23",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10647",
        "person_id": "USER_018",
        "order_date": "2026-02-28",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10647",
        "person_id": "USER_018",
        "order_date": "2026-02-28",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10647",
        "person_id": "USER_018",
        "order_date": "2026-02-28",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10648",
        "person_id": "USER_018",
        "order_date": "2026-03-03",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10648",
        "person_id": "USER_018",
        "order_date": "2026-03-03",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10649",
        "person_id": "USER_018",
        "order_date": "2026-03-07",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10649",
        "person_id": "USER_018",
        "order_date": "2026-03-07",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10650",
        "person_id": "USER_018",
        "order_date": "2026-03-11",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10650",
        "person_id": "USER_018",
        "order_date": "2026-03-11",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10651",
        "person_id": "USER_018",
        "order_date": "2026-03-16",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10652",
        "person_id": "USER_018",
        "order_date": "2026-03-19",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10653",
        "person_id": "USER_018",
        "order_date": "2026-03-25",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10653",
        "person_id": "USER_018",
        "order_date": "2026-03-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10654",
        "person_id": "USER_018",
        "order_date": "2026-03-30",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10654",
        "person_id": "USER_018",
        "order_date": "2026-03-30",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10655",
        "person_id": "USER_018",
        "order_date": "2026-04-05",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10655",
        "person_id": "USER_018",
        "order_date": "2026-04-05",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10655",
        "person_id": "USER_018",
        "order_date": "2026-04-05",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10656",
        "person_id": "USER_018",
        "order_date": "2026-04-08",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10656",
        "person_id": "USER_018",
        "order_date": "2026-04-08",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10657",
        "person_id": "USER_018",
        "order_date": "2026-04-12",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10657",
        "person_id": "USER_018",
        "order_date": "2026-04-12",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10658",
        "person_id": "USER_018",
        "order_date": "2026-04-15",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10659",
        "person_id": "USER_018",
        "order_date": "2026-04-20",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10659",
        "person_id": "USER_018",
        "order_date": "2026-04-20",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10659",
        "person_id": "USER_018",
        "order_date": "2026-04-20",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10660",
        "person_id": "USER_018",
        "order_date": "2026-04-24",
        "product_name": "Coca-Cola Soft Drink Original Taste (750ml)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 45,
        "brand": "Coca-Cola"
      },
      {
        "order_id": "ORD_10660",
        "person_id": "USER_018",
        "order_date": "2026-04-24",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10661",
        "person_id": "USER_018",
        "order_date": "2026-04-27",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10661",
        "person_id": "USER_018",
        "order_date": "2026-04-27",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10662",
        "person_id": "USER_018",
        "order_date": "2026-05-01",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10662",
        "person_id": "USER_018",
        "order_date": "2026-05-01",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10662",
        "person_id": "USER_018",
        "order_date": "2026-05-01",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10663",
        "person_id": "USER_018",
        "order_date": "2026-05-06",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10663",
        "person_id": "USER_018",
        "order_date": "2026-05-06",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10664",
        "person_id": "USER_018",
        "order_date": "2026-05-10",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10664",
        "person_id": "USER_018",
        "order_date": "2026-05-10",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10664",
        "person_id": "USER_018",
        "order_date": "2026-05-10",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10665",
        "person_id": "USER_018",
        "order_date": "2026-05-14",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10665",
        "person_id": "USER_018",
        "order_date": "2026-05-14",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10666",
        "person_id": "USER_018",
        "order_date": "2026-05-18",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10666",
        "person_id": "USER_018",
        "order_date": "2026-05-18",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 1,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10666",
        "person_id": "USER_018",
        "order_date": "2026-05-18",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 1,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10667",
        "person_id": "USER_018",
        "order_date": "2026-05-22",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10668",
        "person_id": "USER_018",
        "order_date": "2026-05-27",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10669",
        "person_id": "USER_018",
        "order_date": "2026-05-31",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10669",
        "person_id": "USER_018",
        "order_date": "2026-05-31",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10669",
        "person_id": "USER_018",
        "order_date": "2026-05-31",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 80,
        "brand": "Cadbury"
      },
      {
        "order_id": "ORD_10670",
        "person_id": "USER_018",
        "order_date": "2026-06-03",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10670",
        "person_id": "USER_018",
        "order_date": "2026-06-03",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10670",
        "person_id": "USER_018",
        "order_date": "2026-06-03",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10671",
        "person_id": "USER_018",
        "order_date": "2026-06-07",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10671",
        "person_id": "USER_018",
        "order_date": "2026-06-07",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10672",
        "person_id": "USER_018",
        "order_date": "2026-06-13",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10673",
        "person_id": "USER_018",
        "order_date": "2026-06-16",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10673",
        "person_id": "USER_018",
        "order_date": "2026-06-16",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10673",
        "person_id": "USER_018",
        "order_date": "2026-06-16",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10674",
        "person_id": "USER_018",
        "order_date": "2026-06-21",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10674",
        "person_id": "USER_018",
        "order_date": "2026-06-21",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10674",
        "person_id": "USER_018",
        "order_date": "2026-06-21",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10675",
        "person_id": "USER_018",
        "order_date": "2026-06-24",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10675",
        "person_id": "USER_018",
        "order_date": "2026-06-24",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10675",
        "person_id": "USER_018",
        "order_date": "2026-06-24",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10676",
        "person_id": "USER_018",
        "order_date": "2026-06-29",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10677",
        "person_id": "USER_018",
        "order_date": "2026-07-05",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10677",
        "person_id": "USER_018",
        "order_date": "2026-07-05",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10677",
        "person_id": "USER_018",
        "order_date": "2026-07-05",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 1,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10678",
        "person_id": "USER_018",
        "order_date": "2026-07-10",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10678",
        "person_id": "USER_018",
        "order_date": "2026-07-10",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10679",
        "person_id": "USER_018",
        "order_date": "2026-07-14",
        "product_name": "Pedigree Chicken Dry Dog Food (1kg)",
        "category": "Pet Care",
        "quantity": 2,
        "price": 340,
        "brand": "Pedigree"
      },
      {
        "order_id": "ORD_10679",
        "person_id": "USER_018",
        "order_date": "2026-07-14",
        "product_name": "Lay's India's Magic Masala Potato Chips",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Lay's"
      },
      {
        "order_id": "ORD_10680",
        "person_id": "USER_018",
        "order_date": "2026-07-20",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10681",
        "person_id": "USER_018",
        "order_date": "2026-07-25",
        "product_name": "Haldiram's Nagpur Bhujia Sev",
        "category": "Snacks & Beverages",
        "quantity": 1,
        "price": 55,
        "brand": "Haldiram's"
      },
      {
        "order_id": "ORD_10681",
        "person_id": "USER_018",
        "order_date": "2026-07-25",
        "product_name": "Whiskas Chicken Gourmet Cat Food",
        "category": "Pet Care",
        "quantity": 2,
        "price": 280,
        "brand": "Whiskas"
      },
      {
        "order_id": "ORD_10681",
        "person_id": "USER_018",
        "order_date": "2026-07-25",
        "product_name": "Kurkure Masala Munch (90g)",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 20,
        "brand": "Kurkure"
      },
      {
        "order_id": "ORD_10682",
        "person_id": "USER_018",
        "order_date": "2026-07-29",
        "product_name": "Meat Up Milk Biscuits for Dogs",
        "category": "Pet Care",
        "quantity": 2,
        "price": 150,
        "brand": "Meat Up"
      },
      {
        "order_id": "ORD_10682",
        "person_id": "USER_018",
        "order_date": "2026-07-29",
        "product_name": "Cadbury Dairy Milk Silk Chocolate",
        "category": "Snacks & Beverages",
        "quantity": 2,
        "price": 80,
        "brand": "Cadbury"
      }
    ]
  },
  "USER_019": {
    "person_id": "USER_019",
    "total_items_purchased": 54,
    "total_unique_orders": 23,
    "date_range": "2026-02-04 to 2026-07-28",
    "purchased_categories_count": 3,
    "purchased_categories": [
      "Bakery",
      "Cleaning & Household",
      "Groceries & Staples"
    ],
    "never_touched_categories_count": 6,
    "never_touched_categories": [
      "Dairy & Milk",
      "Snacks & Beverages",
      "Personal Care",
      "Health & Pharma",
      "Pet Care",
      "Fruits & Vegetables"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 12,
        "avg_days_between_orders": 14.3
      },
      "Cleaning & Household": {
        "total_orders": 14,
        "avg_days_between_orders": 12.5
      },
      "Groceries & Staples": {
        "total_orders": 17,
        "avg_days_between_orders": 10.9
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-07-11",
        "days_since_last_order": 22,
        "status": "Occasional Reorder"
      },
      "Cleaning & Household": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      },
      "Groceries & Staples": {
        "last_order_date": "2026-07-28",
        "days_since_last_order": 5,
        "status": "Regular Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10683",
        "person_id": "USER_019",
        "order_date": "2026-02-04",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10683",
        "person_id": "USER_019",
        "order_date": "2026-02-04",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10683",
        "person_id": "USER_019",
        "order_date": "2026-02-04",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10684",
        "person_id": "USER_019",
        "order_date": "2026-02-10",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10684",
        "person_id": "USER_019",
        "order_date": "2026-02-10",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10684",
        "person_id": "USER_019",
        "order_date": "2026-02-10",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10685",
        "person_id": "USER_019",
        "order_date": "2026-02-16",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10685",
        "person_id": "USER_019",
        "order_date": "2026-02-16",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10685",
        "person_id": "USER_019",
        "order_date": "2026-02-16",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10686",
        "person_id": "USER_019",
        "order_date": "2026-02-25",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10686",
        "person_id": "USER_019",
        "order_date": "2026-02-25",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10686",
        "person_id": "USER_019",
        "order_date": "2026-02-25",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10687",
        "person_id": "USER_019",
        "order_date": "2026-03-06",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10688",
        "person_id": "USER_019",
        "order_date": "2026-03-14",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10689",
        "person_id": "USER_019",
        "order_date": "2026-03-23",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10689",
        "person_id": "USER_019",
        "order_date": "2026-03-23",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10689",
        "person_id": "USER_019",
        "order_date": "2026-03-23",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10690",
        "person_id": "USER_019",
        "order_date": "2026-03-31",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10691",
        "person_id": "USER_019",
        "order_date": "2026-04-08",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10692",
        "person_id": "USER_019",
        "order_date": "2026-04-17",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10692",
        "person_id": "USER_019",
        "order_date": "2026-04-17",
        "product_name": "Fortune Sunlite Sunflower Oil (1L)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 145,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10692",
        "person_id": "USER_019",
        "order_date": "2026-04-17",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10693",
        "person_id": "USER_019",
        "order_date": "2026-04-26",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10693",
        "person_id": "USER_019",
        "order_date": "2026-04-26",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10694",
        "person_id": "USER_019",
        "order_date": "2026-05-04",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10694",
        "person_id": "USER_019",
        "order_date": "2026-05-04",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10695",
        "person_id": "USER_019",
        "order_date": "2026-05-11",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10695",
        "person_id": "USER_019",
        "order_date": "2026-05-11",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10696",
        "person_id": "USER_019",
        "order_date": "2026-05-20",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10696",
        "person_id": "USER_019",
        "order_date": "2026-05-20",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10697",
        "person_id": "USER_019",
        "order_date": "2026-05-27",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10697",
        "person_id": "USER_019",
        "order_date": "2026-05-27",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10697",
        "person_id": "USER_019",
        "order_date": "2026-05-27",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10698",
        "person_id": "USER_019",
        "order_date": "2026-06-05",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10698",
        "person_id": "USER_019",
        "order_date": "2026-06-05",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10698",
        "person_id": "USER_019",
        "order_date": "2026-06-05",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10699",
        "person_id": "USER_019",
        "order_date": "2026-06-14",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 1,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10699",
        "person_id": "USER_019",
        "order_date": "2026-06-14",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10699",
        "person_id": "USER_019",
        "order_date": "2026-06-14",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      },
      {
        "order_id": "ORD_10700",
        "person_id": "USER_019",
        "order_date": "2026-06-20",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10700",
        "person_id": "USER_019",
        "order_date": "2026-06-20",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10701",
        "person_id": "USER_019",
        "order_date": "2026-06-28",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10701",
        "person_id": "USER_019",
        "order_date": "2026-06-28",
        "product_name": "Aashirvaad Shudh Chakki Atta (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 245,
        "brand": "Aashirvaad"
      },
      {
        "order_id": "ORD_10702",
        "person_id": "USER_019",
        "order_date": "2026-07-04",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10702",
        "person_id": "USER_019",
        "order_date": "2026-07-04",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10702",
        "person_id": "USER_019",
        "order_date": "2026-07-04",
        "product_name": "Colin Glass & Surface Cleaner Spray",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 110,
        "brand": "Colin"
      },
      {
        "order_id": "ORD_10703",
        "person_id": "USER_019",
        "order_date": "2026-07-11",
        "product_name": "Fortune Everyday Special Basmati Rice (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 115,
        "brand": "Fortune"
      },
      {
        "order_id": "ORD_10703",
        "person_id": "USER_019",
        "order_date": "2026-07-11",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10704",
        "person_id": "USER_019",
        "order_date": "2026-07-19",
        "product_name": "Vim Dishwash Gel Lemon (500ml)",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 105,
        "brand": "Vim"
      },
      {
        "order_id": "ORD_10704",
        "person_id": "USER_019",
        "order_date": "2026-07-19",
        "product_name": "Tata Salt Vacuum Evaporated (1kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 28,
        "brand": "Tata"
      },
      {
        "order_id": "ORD_10704",
        "person_id": "USER_019",
        "order_date": "2026-07-19",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10705",
        "person_id": "USER_019",
        "order_date": "2026-07-28",
        "product_name": "India Gate Sona Masoori Rice (5kg)",
        "category": "Groceries & Staples",
        "quantity": 2,
        "price": 360,
        "brand": "India Gate"
      },
      {
        "order_id": "ORD_10705",
        "person_id": "USER_019",
        "order_date": "2026-07-28",
        "product_name": "Surf Excel Matic Liquid Detergent (1L)",
        "category": "Cleaning & Household",
        "quantity": 1,
        "price": 220,
        "brand": "Surf Excel"
      },
      {
        "order_id": "ORD_10705",
        "person_id": "USER_019",
        "order_date": "2026-07-28",
        "product_name": "Harpic Power Plus Toilet Cleaner",
        "category": "Cleaning & Household",
        "quantity": 2,
        "price": 98,
        "brand": "Harpic"
      }
    ]
  },
  "USER_020": {
    "person_id": "USER_020",
    "total_items_purchased": 82,
    "total_unique_orders": 40,
    "date_range": "2026-02-04 to 2026-08-01",
    "purchased_categories_count": 4,
    "purchased_categories": [
      "Bakery",
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Health & Pharma"
    ],
    "never_touched_categories_count": 5,
    "never_touched_categories": [
      "Groceries & Staples",
      "Snacks & Beverages",
      "Personal Care",
      "Pet Care",
      "Cleaning & Household"
    ],
    "category_reorder_frequency": {
      "Bakery": {
        "total_orders": 15,
        "avg_days_between_orders": 12.1
      },
      "Dairy & Milk": {
        "total_orders": 20,
        "avg_days_between_orders": 8.9
      },
      "Fruits & Vegetables": {
        "total_orders": 19,
        "avg_days_between_orders": 8.7
      },
      "Health & Pharma": {
        "total_orders": 10,
        "avg_days_between_orders": 17.8
      }
    },
    "category_recency": {
      "Bakery": {
        "last_order_date": "2026-08-01",
        "days_since_last_order": 1,
        "status": "Regular Reorder"
      },
      "Dairy & Milk": {
        "last_order_date": "2026-07-23",
        "days_since_last_order": 10,
        "status": "Regular Reorder"
      },
      "Fruits & Vegetables": {
        "last_order_date": "2026-07-10",
        "days_since_last_order": 23,
        "status": "Occasional Reorder"
      },
      "Health & Pharma": {
        "last_order_date": "2026-07-14",
        "days_since_last_order": 19,
        "status": "Occasional Reorder"
      }
    },
    "full_order_history": [
      {
        "order_id": "ORD_10706",
        "person_id": "USER_020",
        "order_date": "2026-02-04",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10706",
        "person_id": "USER_020",
        "order_date": "2026-02-04",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10706",
        "person_id": "USER_020",
        "order_date": "2026-02-04",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10707",
        "person_id": "USER_020",
        "order_date": "2026-02-08",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10708",
        "person_id": "USER_020",
        "order_date": "2026-02-12",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10708",
        "person_id": "USER_020",
        "order_date": "2026-02-12",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10709",
        "person_id": "USER_020",
        "order_date": "2026-02-15",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10709",
        "person_id": "USER_020",
        "order_date": "2026-02-15",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10710",
        "person_id": "USER_020",
        "order_date": "2026-02-21",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10711",
        "person_id": "USER_020",
        "order_date": "2026-02-26",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10711",
        "person_id": "USER_020",
        "order_date": "2026-02-26",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10711",
        "person_id": "USER_020",
        "order_date": "2026-02-26",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10712",
        "person_id": "USER_020",
        "order_date": "2026-03-03",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10713",
        "person_id": "USER_020",
        "order_date": "2026-03-09",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10714",
        "person_id": "USER_020",
        "order_date": "2026-03-15",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10714",
        "person_id": "USER_020",
        "order_date": "2026-03-15",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10714",
        "person_id": "USER_020",
        "order_date": "2026-03-15",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10715",
        "person_id": "USER_020",
        "order_date": "2026-03-20",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10715",
        "person_id": "USER_020",
        "order_date": "2026-03-20",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10715",
        "person_id": "USER_020",
        "order_date": "2026-03-20",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10716",
        "person_id": "USER_020",
        "order_date": "2026-03-24",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10716",
        "person_id": "USER_020",
        "order_date": "2026-03-24",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10717",
        "person_id": "USER_020",
        "order_date": "2026-03-28",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10717",
        "person_id": "USER_020",
        "order_date": "2026-03-28",
        "product_name": "Revital H Daily Health Supplement",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 310,
        "brand": "Revital"
      },
      {
        "order_id": "ORD_10718",
        "person_id": "USER_020",
        "order_date": "2026-04-02",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10718",
        "person_id": "USER_020",
        "order_date": "2026-04-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 3,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10719",
        "person_id": "USER_020",
        "order_date": "2026-04-08",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10720",
        "person_id": "USER_020",
        "order_date": "2026-04-12",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10721",
        "person_id": "USER_020",
        "order_date": "2026-04-17",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10722",
        "person_id": "USER_020",
        "order_date": "2026-04-20",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10722",
        "person_id": "USER_020",
        "order_date": "2026-04-20",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10723",
        "person_id": "USER_020",
        "order_date": "2026-04-25",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10724",
        "person_id": "USER_020",
        "order_date": "2026-04-30",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10724",
        "person_id": "USER_020",
        "order_date": "2026-04-30",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10724",
        "person_id": "USER_020",
        "order_date": "2026-04-30",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10725",
        "person_id": "USER_020",
        "order_date": "2026-05-03",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10725",
        "person_id": "USER_020",
        "order_date": "2026-05-03",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10726",
        "person_id": "USER_020",
        "order_date": "2026-05-08",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10726",
        "person_id": "USER_020",
        "order_date": "2026-05-08",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10726",
        "person_id": "USER_020",
        "order_date": "2026-05-08",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10727",
        "person_id": "USER_020",
        "order_date": "2026-05-13",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 1,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10727",
        "person_id": "USER_020",
        "order_date": "2026-05-13",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10728",
        "person_id": "USER_020",
        "order_date": "2026-05-16",
        "product_name": "Vicks Vaporub Balm (50g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 145,
        "brand": "Vicks"
      },
      {
        "order_id": "ORD_10729",
        "person_id": "USER_020",
        "order_date": "2026-05-21",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10729",
        "person_id": "USER_020",
        "order_date": "2026-05-21",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10729",
        "person_id": "USER_020",
        "order_date": "2026-05-21",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10730",
        "person_id": "USER_020",
        "order_date": "2026-05-25",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10730",
        "person_id": "USER_020",
        "order_date": "2026-05-25",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10731",
        "person_id": "USER_020",
        "order_date": "2026-05-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10731",
        "person_id": "USER_020",
        "order_date": "2026-05-30",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10731",
        "person_id": "USER_020",
        "order_date": "2026-05-30",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10732",
        "person_id": "USER_020",
        "order_date": "2026-06-02",
        "product_name": "Robusta Banana (Pack of 6)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 40,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10732",
        "person_id": "USER_020",
        "order_date": "2026-06-02",
        "product_name": "Fresh Hybrid Tomato (500g)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 25,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10733",
        "person_id": "USER_020",
        "order_date": "2026-06-08",
        "product_name": "Britannia 100% Whole Wheat Sandwich Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 45,
        "brand": "Britannia"
      },
      {
        "order_id": "ORD_10733",
        "person_id": "USER_020",
        "order_date": "2026-06-08",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10734",
        "person_id": "USER_020",
        "order_date": "2026-06-11",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10734",
        "person_id": "USER_020",
        "order_date": "2026-06-11",
        "product_name": "Fresh Shimla Apple (4 pcs)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 140,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10735",
        "person_id": "USER_020",
        "order_date": "2026-06-14",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 2,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10735",
        "person_id": "USER_020",
        "order_date": "2026-06-14",
        "product_name": "Country Delight Pure Farm Cow Milk",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 38,
        "brand": "Country Delight"
      },
      {
        "order_id": "ORD_10735",
        "person_id": "USER_020",
        "order_date": "2026-06-14",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10736",
        "person_id": "USER_020",
        "order_date": "2026-06-19",
        "product_name": "Nandini GoodLife Pure Cow Milk (Tetra)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 54,
        "brand": "Nandini"
      },
      {
        "order_id": "ORD_10736",
        "person_id": "USER_020",
        "order_date": "2026-06-19",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10737",
        "person_id": "USER_020",
        "order_date": "2026-06-25",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10737",
        "person_id": "USER_020",
        "order_date": "2026-06-25",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10737",
        "person_id": "USER_020",
        "order_date": "2026-06-25",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10738",
        "person_id": "USER_020",
        "order_date": "2026-06-30",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10738",
        "person_id": "USER_020",
        "order_date": "2026-06-30",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10738",
        "person_id": "USER_020",
        "order_date": "2026-06-30",
        "product_name": "Fresh Potato / Aloo (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 30,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10739",
        "person_id": "USER_020",
        "order_date": "2026-07-04",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      },
      {
        "order_id": "ORD_10739",
        "person_id": "USER_020",
        "order_date": "2026-07-04",
        "product_name": "Himalaya Daily Health Multivitamins (60 Tabs)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 299,
        "brand": "Himalaya"
      },
      {
        "order_id": "ORD_10740",
        "person_id": "USER_020",
        "order_date": "2026-07-10",
        "product_name": "Fresh Onion (1kg)",
        "category": "Fruits & Vegetables",
        "quantity": 1,
        "price": 35,
        "brand": "Instamart Fresh"
      },
      {
        "order_id": "ORD_10741",
        "person_id": "USER_020",
        "order_date": "2026-07-14",
        "product_name": "Amul Malai Paneer (200g)",
        "category": "Dairy & Milk",
        "quantity": 1,
        "price": 90,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10741",
        "person_id": "USER_020",
        "order_date": "2026-07-14",
        "product_name": "Dabur Chyawanprash Awaleha (500g)",
        "category": "Health & Pharma",
        "quantity": 2,
        "price": 225,
        "brand": "Dabur"
      },
      {
        "order_id": "ORD_10741",
        "person_id": "USER_020",
        "order_date": "2026-07-14",
        "product_name": "Amul Taaza Fresh Toned Milk (Pouch)",
        "category": "Dairy & Milk",
        "quantity": 2,
        "price": 27,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10742",
        "person_id": "USER_020",
        "order_date": "2026-07-17",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10743",
        "person_id": "USER_020",
        "order_date": "2026-07-23",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10743",
        "person_id": "USER_020",
        "order_date": "2026-07-23",
        "product_name": "Mother Dairy Set Curd (400g)",
        "category": "Dairy & Milk",
        "quantity": 3,
        "price": 45,
        "brand": "Mother Dairy"
      },
      {
        "order_id": "ORD_10743",
        "person_id": "USER_020",
        "order_date": "2026-07-23",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10744",
        "person_id": "USER_020",
        "order_date": "2026-07-26",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 1,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10744",
        "person_id": "USER_020",
        "order_date": "2026-07-26",
        "product_name": "English Oven Multi-Grain Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "English Oven"
      },
      {
        "order_id": "ORD_10744",
        "person_id": "USER_020",
        "order_date": "2026-07-26",
        "product_name": "Amul Garlic & Herb Butter Toast",
        "category": "Bakery",
        "quantity": 2,
        "price": 55,
        "brand": "Amul"
      },
      {
        "order_id": "ORD_10745",
        "person_id": "USER_020",
        "order_date": "2026-08-01",
        "product_name": "Modern Soft White Sandwich Bread",
        "category": "Bakery",
        "quantity": 2,
        "price": 35,
        "brand": "Modern"
      }
    ]
  }
};

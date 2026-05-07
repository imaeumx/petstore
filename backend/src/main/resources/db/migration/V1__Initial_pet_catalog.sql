-- V1__Initial_pet_catalog.sql
-- Create Pet Type and Pet tables with initial schema and seed data

CREATE TABLE pet_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE pet_types IS 'Pet type categories (dogs, cats, birds, etc.)';
COMMENT ON COLUMN pet_types.name IS 'Unique pet type name';

CREATE TABLE pets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type_id INTEGER NOT NULL REFERENCES pet_types(id) ON DELETE RESTRICT,
    summary VARCHAR(255),
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE pets IS 'Pet catalog entries';
COMMENT ON COLUMN pets.type_id IS 'Foreign key to pet_types table';
COMMENT ON COLUMN pets.summary IS 'Short description of the pet';
COMMENT ON COLUMN pets.description IS 'Detailed description of the pet';
COMMENT ON COLUMN pets.image_url IS 'URL to pet image';

-- Create index on type_id for filter queries
CREATE INDEX idx_pets_type_id ON pets(type_id);

-- Seed initial pet types
INSERT INTO pet_types (name) VALUES ('dogs'), ('cats'), ('birds'), ('reptiles'), ('fishes');

-- Seed initial pets
INSERT INTO pets (name, type_id, summary, description, image_url) VALUES
('Buddy', 1, 'Friendly Golden Retriever', 'A loyal and energetic golden retriever that loves to play fetch and swim.', 'https://via.placeholder.com/300x200?text=Buddy'),
('Whiskers', 2, 'Playful Orange Tabby', 'A curious and affectionate tabby cat that enjoys interactive play.', 'https://via.placeholder.com/300x200?text=Whiskers'),
('Tweety', 3, 'Cheerful Canary', 'A bright and singing canary with beautiful plumage.', 'https://via.placeholder.com/300x200?text=Tweety'),
('Scales', 4, 'Bearded Dragon', 'A calm and gentle bearded dragon that is perfect for handling.', 'https://via.placeholder.com/300x200?text=Scales'),
('Bubbles', 5, 'Colorful Goldfish', 'A cheerful and active goldfish that brings joy to any aquarium.', 'https://via.placeholder.com/300x200?text=Bubbles');

#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

BASE_URL="http://localhost:3000/api"
token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwZDcyNjdjNy01YzU3LTQ2NDItOGVjZi0xNDkwZTY0YjE3MjciLCJyb2xlIjoiTEVDVFVSRVIiLCJpYXQiOjE3NzE4Njc5MjksImV4cCI6MTc3NDQ1OTkyOX0.mZpLCbx75vHAVvEUK_S7F_igiJOFoXE6g_EoCUUNX04"

echo -e "${BLUE}🚀 Starting data population...${NC}\n"
echo "=================================================="
echo ""

# Departments array
departments=(
  "Computer Science"
  "Mathematics"
  "Physics"
  "Chemistry"
  "Biology"
  "Engineering"
  "Business Administration"
  "Economics"
  "Psychology"
  "English Literature"
)

# Populate Departments
echo -e "${BLUE}📚 Populating Departments...${NC}\n"

dept_success=0
dept_skipped=0

for dept in "${departments[@]}"; do
  response=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/admin/department" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $token" \
    -d "{\"department\": \"$dept\"}")
  
  http_code=$(echo "$response" | tail -n1)
  body=$(echo "$response" | sed '$d')
  
  if [ "$http_code" -eq 201 ]; then
    echo -e "${GREEN}✅ Created department: $dept${NC}"
    ((dept_success++))
  elif [ "$http_code" -eq 400 ] || [ "$http_code" -eq 409 ]; then
    echo -e "${YELLOW}⚠️  $dept: Already exists${NC}"
    ((dept_skipped++))
  else
    echo -e "${RED}❌ Error creating $dept (HTTP $http_code)${NC}"
  fi
done

echo ""
echo -e "${GREEN}✅ Departments population complete!${NC}"
echo -e "   Created: $dept_success | Skipped: $dept_skipped"
echo ""

# Populate Locations
echo -e "${BLUE}📍 Populating Locations...${NC}\n"

loc_success=0
loc_skipped=0

# Function to create location
create_location() {
  local building="$1"
  local abbv="$2"
  local lat="$3"
  local lng="$4"
  
  response=$(curl -s -w "\n%{http_code}" -X POST "$BASE_URL/admin/location" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $token" \
    -d "{
      \"officeBuilding\": \"$building\",
      \"abbv\": \"$abbv\",
      \"latitude\": $lat,
      \"longitude\": $lng
    }")
  
  http_code=$(echo "$response" | tail -n1)
  
  if [ "$http_code" -eq 201 ]; then
    echo -e "${GREEN}✅ Created location: $building ($abbv)${NC}"
    ((loc_success++))
  elif [ "$http_code" -eq 400 ] || [ "$http_code" -eq 409 ]; then
    echo -e "${YELLOW}⚠️  $building: Already exists${NC}"
    ((loc_skipped++))
  else
    echo -e "${RED}❌ Error creating $building (HTTP $http_code)${NC}"
  fi
}

# Create locations
create_location "New Horizons A" "NHA" 6.890433657601866 3.7231911394468593
create_location "New Horizons B" "NHB" 6.5250 3.3800
create_location "Babcock University Center for Open distance and e-Learning" "BUCODeL" 6.891600060000752 3.7231997920285615
create_location "Laz Otti Library" "Library" 6.892372166913684 3.7224823163420555
create_location "Babcock Business School" "BBS" 6.89069455043393 3.7236477691491645
create_location "Babcock University Bursary Office Complex" "BUSARY" 6.890136406286276 3.722981703152719


echo ""
echo -e "${GREEN}✅ Locations population complete!${NC}"
echo -e "   Created: $loc_success | Skipped: $loc_skipped"
echo ""

# Summary
echo "=================================================="
echo -e "${BLUE}📊 Summary:${NC}"
echo "   Departments:"
echo "     - Created: $dept_success"
echo "     - Skipped: $dept_skipped"
echo "   Locations:"
echo "     - Created: $loc_success"
echo "     - Skipped: $loc_skipped"
echo ""
echo -e "${GREEN}✅ All data populated successfully!${NC}\n"
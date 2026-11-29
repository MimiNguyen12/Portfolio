alter table public.portfolio_entries
  add column if not exists image_credit text,
  add column if not exists image_source_url text;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'portfolio_entries_image_source_url_check'
      and conrelid = 'public.portfolio_entries'::regclass
  ) then
    alter table public.portfolio_entries
      add constraint portfolio_entries_image_source_url_check
      check (image_source_url is null or image_source_url ~ '^https?://');
  end if;
end;
$$;

insert into public.portfolio_entries (
  id,
  section,
  entry_type,
  title,
  summary,
  body,
  image_url,
  image_credit,
  image_source_url,
  display_order,
  is_published
)
values
  (
    'a1000000-0000-4000-8000-000000000001',
    'architecture',
    'concept',
    'Light at the threshold',
    'A study in sequence, shadow, and the moment a small opening changes a room.',
    'Reference study, not a built project: I am interested in how a stair can turn a simple route into an experience of compressed space, quiet light, and pause.',
    'https://upload.wikimedia.org/wikipedia/commons/d/dc/Albi-cathedral-stone-stairs-window-light.jpg',
    'Marc-Julien-Photography - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/186552043',
    1,
    true
  ),
  (
    'a1000000-0000-4000-8000-000000000002',
    'architecture',
    'concept',
    'The city inside the station',
    'A public interior made legible through movement, structure, and daylight.',
    'Reference study, not a built project: Rotterdam Centraal is a prompt for thinking about public scale. Generous volume matters most when routes remain intuitive and the structure gives people a sense of orientation.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/2024_-_photo_of_the_interior_architecture_design_of_the_concrete_hall_of_station_Rotterdam_Centraal_with_people_waiting_-_street_photography_in_free_images_and_high_resolutions%2C_Dutch_photographer_Fons_Heijnsbroek%2C_The_Netherlands.tif/lossy-page1-1920px-thumbnail.tif.jpg',
    'Fons Heijnsbroek - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/164559906',
    2,
    true
  ),
  (
    'a1000000-0000-4000-8000-000000000003',
    'architecture',
    'concept',
    'Timber, craft, and the familiar home',
    'A vernacular facade as a record of place, repair, and material intelligence.',
    'Reference study, not a built project: this timber frame is a reminder that local materials and repeated details can give a building a clear identity without asking for more than it needs.',
    'https://upload.wikimedia.org/wikipedia/commons/b/be/Riegelhaus_Allschwil-Riegelhaus_Basel-Landschaft-historisches_Fachwerkhaus_Allschwil.jpg',
    'Stucki66 - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/193969878',
    3,
    true
  ),
  (
    'a1000000-0000-4000-8000-000000000004',
    'architecture',
    'concept',
    'A facade that filters the street',
    'Geometric blocks, openings, and patterned shade in a residential facade.',
    'Reference study, not a built project: a facade can work as a threshold, letting air and light pass while shaping privacy, shadow, and the rhythm of the street.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Architectural_detail_of_a_house_facade_in_Salmiya%2C_Kuwait_%281970s%29.jpg/1920px-Architectural_detail_of_a_house_facade_in_Salmiya%2C_Kuwait_%281970s%29.jpg',
    'Salwa Farwaneh Dameh - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/196062703',
    4,
    true
  ),
  (
    'a1000000-0000-4000-8000-000000000005',
    'architecture',
    'concept',
    'Concrete shaped by daylight',
    'A civic interior where structure and reflected light share the same quiet voice.',
    'Reference study, not a built project: I am drawn to architecture that lets material and light do the storytelling. The changing brightness across a concrete surface makes the room feel open without losing its sense of calm.',
    'https://upload.wikimedia.org/wikipedia/commons/7/7d/St_Marys_Cathedral_Tokyo_Interior_Concrete_Architecture_by_Kenzo_Tange_-_Ed_Stuurman.jpg',
    'Ed Stuurman - CC BY 4.0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/203244975',
    5,
    true
  ),
  (
    'a2000000-0000-4000-8000-000000000001',
    'personal',
    'post',
    'A sketchbook for ordinary places',
    'A pocket-sized practice of noticing proportions, thresholds, and small repairs.',
    'A prompt for the next walk: collect window proportions, doorways, roof lines, and the little repairs that reveal how a place has changed. Drawing is a way to slow down before trying to explain what I see.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/House_facade_in_%C3%8Ele_d%27Orl%C3%A9ans%2C_Quebec_city%2C_Quebec%2C_Canada202204-23.jpg/1920px-House_facade_in_%C3%8Ele_d%27Orl%C3%A9ans%2C_Quebec_city%2C_Quebec%2C_Canada202204-23.jpg',
    'Wilfredor - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/125416700',
    1,
    true
  ),
  (
    'a2000000-0000-4000-8000-000000000002',
    'personal',
    'post',
    'Reading a room through its routes',
    'Stairs, landings, and sightlines can set the pace of a whole building.',
    'A note on circulation: stairs and landings do more than connect levels. They can set the pace of a building, frame a view, and make an entrance feel like an invitation.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Amsterdam_photo_2018_of_modern_architecture%2C_free_download%3B_interior_of_the_concert_hall_Muziekgebouw_aan_%27t_IJ_-_ground_floor_with_high_staircases_and_access_to_the_great_hall_%28left%29._Fons_Heijnsbroek%2C_free_image_in_high_resolution.tif/lossy-page1-1920px-thumbnail.tif.jpg',
    'Fons Heijnsbroek - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/123697171',
    2,
    true
  ),
  (
    'a2000000-0000-4000-8000-000000000003',
    'personal',
    'post',
    'Light, repeated and remembered',
    'An observation on how reflection, rhythm, and people make a public room feel alive.',
    'A thought to carry into the next sketch: daylight is never a single effect. It shifts through reflection, surface, and the movement of people, changing how a familiar route feels.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/2023_-_photo_of_Station_Breda%2C_the_wide_corridor_passage_with_people_walking_and_interior_lighting._Modern_Dutch_station_architecture_in_an_old_city._Street_photography_in_high_resolutions_by_Fons_Heijnsbroek%2C_Netherlands.tif/lossy-page1-1920px-thumbnail.tif.jpg',
    'Fons Heijnsbroek - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/168567056',
    3,
    true
  ),
  (
    'a3000000-0000-4000-8000-000000000001',
    'social',
    'update',
    'Welcome to the studio notebook',
    'A shared pinboard for architecture references, evolving ideas, and useful questions.',
    'This is a place to collect architecture references and questions worth carrying forward. First question: how can a large public interior feel generous and human at the same time?',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/2024_-_free_download_photo_of_shopping_people_in_the_modern_interior_design_of_the_shop_mall_Hoog_Catharijne%2C_Utrecht._Street_photography_of_Dutch_modern_architecture_in_high_resolution_by_Fons_Heijnsbroek%2C_The_Netherlands.tif/lossy-page1-1920px-thumbnail.tif.jpg',
    'Fons Heijnsbroek - CC0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/168035580',
    1,
    true
  ),
  (
    'a3000000-0000-4000-8000-000000000002',
    'social',
    'update',
    'What should I study next?',
    'Share a building, material, or place you think deserves a closer look.',
    'I am building a visual notebook around light, material, and the everyday experience of place. Leave a note with a building, architect, or design question you would like to see explored here.',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Interior_of_the_National_Gallery_Singapore.jpg/1920px-Interior_of_the_National_Gallery_Singapore.jpg',
    'Basile Morin - CC BY-SA 4.0',
    'https://commons.wikimedia.org/wiki/Special:Redirect/page/73864452',
    2,
    true
  )
on conflict (id) do nothing;

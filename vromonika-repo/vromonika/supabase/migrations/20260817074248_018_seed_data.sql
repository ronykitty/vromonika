-- Bangladesh's 8 divisions (idempotent — safe to re-run)
insert into divisions (name_en, name_bn, geo_code) values
  ('Dhaka', 'ঢাকা', 'BD-A'),
  ('Chattogram', 'চট্টগ্রাম', 'BD-B'),
  ('Rajshahi', 'রাজশাহী', 'BD-C'),
  ('Khulna', 'খুলনা', 'BD-D'),
  ('Barishal', 'বরিশাল', 'BD-E'),
  ('Sylhet', 'সিলেট', 'BD-F'),
  ('Rangpur', 'রংপুর', 'BD-G'),
  ('Mymensingh', 'ময়মনসিংহ', 'BD-H')
on conflict (geo_code) do nothing;

-- System default trip categories (owner_id null)
insert into trip_categories (owner_id, name_en, name_bn, icon) values
  (null, 'Family', 'পারিবারিক', 'users'),
  (null, 'Solo', 'একক', 'user'),
  (null, 'Friends', 'বন্ধুদের সাথে', 'users-2'),
  (null, 'Adventure', 'দুঃসাহসিক', 'mountain'),
  (null, 'Religious', 'ধর্মীয়', 'landmark'),
  (null, 'Business', 'ব্যবসায়িক', 'briefcase')
on conflict (name_bn) where owner_id is null do nothing;

-- System default expense categories (owner_id null)
insert into expense_categories (owner_id, name_en, name_bn, icon) values
  (null, 'Transport', 'যাতায়াত', 'bus'),
  (null, 'Food', 'খাবার', 'utensils'),
  (null, 'Accommodation', 'থাকার ব্যবস্থা', 'bed'),
  (null, 'Tickets & Entry', 'টিকিট', 'ticket'),
  (null, 'Shopping', 'কেনাকাটা', 'shopping-bag'),
  (null, 'Other', 'অন্যান্য', 'more-horizontal')
on conflict (name_bn) where owner_id is null do nothing;

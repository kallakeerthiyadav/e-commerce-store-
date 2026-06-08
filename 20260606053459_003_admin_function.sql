-- Create a function to set admin status
CREATE OR REPLACE FUNCTION set_admin(user_email TEXT)
RETURNS void AS $$
BEGIN
  UPDATE profiles
  SET is_admin = true
  WHERE email = user_email;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
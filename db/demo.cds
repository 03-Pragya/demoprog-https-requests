namespace demo;

entity Books {
  key ID: Integer;
  title: String(100);
  stock: Integer;
  status: String(20);
}
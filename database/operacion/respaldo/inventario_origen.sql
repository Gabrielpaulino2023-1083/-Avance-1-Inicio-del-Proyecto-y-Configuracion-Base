SELECT json_build_object(
 'version',1,'server_version_num',current_setting('server_version_num')::integer,
 'base',current_database(),'encoding',pg_encoding_to_char(d.encoding),
 'proveedor_locale',d.datlocprovider,'lc_collate',d.datcollate,'lc_ctype',d.datctype,'locale',d.datlocale,
 'roles',(SELECT json_agg(rolname ORDER BY rolname) FROM pg_roles WHERE oid IN(
  SELECT refobjid FROM pg_shdepend WHERE dbid=d.oid AND refclassid='pg_authid'::regclass
  UNION SELECT d.datdba
  UNION SELECT oid FROM pg_roles WHERE rolname IN('plataforma_backend','plataforma_operaciones','plataforma_worker')) AND rolname!~'^pg_')
)::text AS inventario FROM pg_database d WHERE d.datname=current_database();

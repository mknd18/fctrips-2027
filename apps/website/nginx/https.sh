sudo certbot --nginx -d fctrips.com -d www.fctrips.com -d api.fctrips.com


ln -s ../sites-available/fctrips fctrips

sudo certbot --nginx -d fctrips.com -d www.fctrips.com -d api.fctrips.com
sudo nginx -t
sudo systemctl restart nginx
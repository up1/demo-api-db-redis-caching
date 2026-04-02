# Perf testing with wrk random id 1-100000 
# http://localhost:3000/employee/:id

wrk -t10 -c100 -d10s -s load_script.lua http://localhost:3000
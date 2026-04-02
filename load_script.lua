-- Ramdomwrite id 1-100000
-- http://localhost:3000/employee/:id

local counter = 0
request = function()
    -- random id 1-100000
    counter = math.random(1, 100000)
    -- Generate a dynamic path, e.g., /employee/1, /employee/2
    path = "/employee/" .. counter
    return wrk.format("GET", path)
end
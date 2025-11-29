require 'sinatra'
require 'sinatra/json'
require 'sinatra/cross_origin'
require 'json'

STUDENTS_PATH = File.expand_path("data/students.json", __dir__)
STUDENTS = JSON.parse(File.read(STUDENTS_PATH))

configure do
  register Sinatra::CrossOrigin
  enable :cross_origin
  set :allow_origin, "*"
  set :allow_methods, %i[get, options]
  set :allow_headers, %i[content_type]
end

before do
  content_type :json
  cross_origin
end

options '*' do
  204
end

get "/students" do
  json STUDENTS
end
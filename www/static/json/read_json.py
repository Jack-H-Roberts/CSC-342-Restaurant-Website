# **Code is inspired from geeksforgeeks.org and stack overflow pages** - Collin

import csv
import json

def make_json(csvFilePath, jsonFilePath):
    
    data = {}
    
    # Open a csv reader called DictReader
    with open(csvFilePath, encoding='utf-8') as csvf:
        csvReader = csv.DictReader(csvf)
        
        # Convert each row into a dictionary and add it to data
        for rows in csvReader:
            
            key = rows['No']
            data[key] = rows

    # Open a json writer, and use the json.dumps() function to dump data
    with open(jsonFilePath, 'w', encoding='utf-8') as jsonf:
        jsonf.write(json.dumps(data, indent=4))

csvFilePath = r'CSC-342-Restaurant-Website-Data - Sheet1.csv'
jsonFilePath = r'CSC-342-Restaurant-Website-JSON.json'

make_json(csvFilePath, jsonFilePath)
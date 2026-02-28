import os
import time
import shutil

#defining the root folder
UPLOAD_ROOT = "uploads"
#defining the max size for files
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB


#function to create new folder inside the root folder based on file type and 
#if file type doesn't match any of the defined type it will be stored in the root folder
def get_upload_folder(mime_type: str) -> str:
    if mime_type == "application/pdf":
        return "pdf"
    elif mime_type == "text/plain":
        return "text"
    elif mime_type.startswith("image/"):
        return "image"
    else:
        return ""

# function to calculate the file size using os module (file.seek is used to move the cursor in the file and it will return the position of the cursor , we are moving the cursor from the start of the file to the end of the file and it will return the distance from where we can know the file size)
def get_file_size(file):
    file.file.seek(0, os.SEEK_END)
    size = file.file.tell()
    file.file.seek(0)
    return size


#Function to upload file to disk storage (Storage of server) ,
#It will return the path of the file on the local storgae and name of the file on the local storage
def upload_file_to_diskstorage(file):

    if file:
        #Calculating file size
        file_size = get_file_size(file)
        #Checking and returning response if file size is greater then the defined max size   
        if file_size > MAX_FILE_SIZE:
            return {
                "success": False,
                "message": "File size exceeds 50MB",
            }

        #getting the folder name according to the file type
        folder = get_upload_folder(file.content_type) 

        #joining the root path with the folder path to get the complete path of the folder where the file will be stored
        upload_path = os.path.join(UPLOAD_ROOT, folder) 

        #creating folder on the "uplaod_path" path
        os.makedirs(upload_path, exist_ok=True)

        #Creating the unique filename using current time
        filename = f"{int(time.time() * 1000)}-{file.filename}"

        #Creating file path by joing the folder path and the filname
        file_path = os.path.join(upload_path, filename) 

        #Copy the file buffers (Real file storing is done here)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        #NOTE - Folder path is the path of the folder where file going to store and the fil path is the complete path of the file (By combining the file upload_patha and the filename )

    return file_path,filename


/**
 * To validate the file format and it's size
 * @param {request} req
 * @param {response} res
 * @param {nextFunction} next
 */
const fileValidation = async(req, res, next) => {
  try {
    const files = req.files;
    const imageFileTypes = ['image/png', 'image/jpeg', 'image/jpg',   'image/svg+xml'];
    const documentFileTypes = [
      'application/pdf',
      'application/mspowerpoint',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/x-excel'
    ];

    if (files){
      files.map((file) => {
        // Checks whether the file format is permitted or not
        if (![...imageFileTypes, ...documentFileTypes, 'video/mp4'].includes(file.mimetype)){
          throw 'File format not supported';
        }
        // Checks that the image and pdf files do not exceed the limit of 25MB
        if ([...imageFileTypes, ...documentFileTypes].includes(file.mimetype) && !(file.size <= 25 * 1024 * 1024)){
          throw 'File size cannot exceed the limit of 25MB';
        }
        // Checks that the video file do not exceed the limit of 100MB
        if (file.mimetype === 'video/mp4' && !(file.size < 100 * 1024 * 1024)){
          throw 'File size cannot exceed the limit of 100MB';
        }
      });
      await next();
    } else {
      next();
    }
  } catch (err){
    if (err?.message)res.status(500).json({'ERROR':err.message});
    else res.status(422).json({'ValidationError':err});
  }
};

module.exports = {fileValidation};
import express from 'express';
import {filterImageFromURL, deleteLocalFiles} from '../util/util.js';

  // Init the Express application
  const app = express();

  // Set the network port
  const port = 8080;
  
  app.use(express.json());


  // @TODO1 IMPLEMENT A RESTFUL ENDPOINT
  // GET /filteredimage?image_url={{URL}}
  // endpoint to filter an image from a public url.
  // IT SHOULD
  //    1
  //    1. validate the image_url query
  //    2. call filterImageFromURL(image_url) to filter the image
  //    3. send the resulting file in the response
  //    4. deletes any files on the server on finish of the response
  // QUERY PARAMATERS
  //    image_url: URL of a publicly accessible image
  // RETURNS
  //   the filtered image file [!!TIP res.sendFile(filteredpath); might be useful]

    /**************************************************************************** */

  //! END @TODO1
    const isValidUrl = (url) => {
        try {
        new URL(url);
        return true;
        } catch (err) {
        return false;
        }
    };
    const isImageUrl = (url) => {
        return (url.match(/\.(jpeg|jpg|gif|png|webp|avif|bmp|tiff)(\?.*)?$/i) != null);
    };
    app.get( "/filteredimage", async (req, res) => {
        try{
            const { image_url } = req.query;
            if (!image_url)
                return res.status(400).send("image url is required");
            if(!isValidUrl(image_url))
                return res.status(400).send("image url must be valid url");
            if(!isImageUrl(image_url))
                return res.status(400).send("image url must be image");
            const path = await filterImageFromURL(image_url);
            res.status(200).sendFile(path, async () => {
                try{
                   await deleteLocalFiles([path]);
                }
                catch (err) {
                    return res.status(500).send(err.message);
                }
                
            });
        }
        catch (error) {
            return res.status(500).send(error.message);
        }    
            
    } );
  
    // Root Endpoint
    // Displays a simple message to the user
    app.get( "/", async (req, res) => {
        res.send("try GET /filteredimage?image_url={{}}")
    } );
    

    // Start the Server
    app.listen( port, () => {
        console.log( `server running http://localhost:${ port }` );
        console.log( `press CTRL+C to stop server` );
    } );

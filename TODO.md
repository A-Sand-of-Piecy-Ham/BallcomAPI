NGINX:
- Transition nginx.conf and default.conf to using new volume mount paths
- Create docker mount bind for locations-enabled/locations-available (Idk about modules or sites)
- Combind sites-available and locations-available, they serve the same purpose
- Figure out what modules-enabled is doing
- Attach temporarary file storage volume to nginx and FastAPI
- Attach media file storage volume to nginx and FastAPI 
- Ensure that static media is being served through Nginx with new media mount volume

API:
- Fix websockets connections, they appear to be broken for roundtable and skyball strikers
- Ensure file spooling works with new volume mounts
- Make sure processing of large files is being done by nginx (can/should nginx handle file upload?)
- Detect debug mode env variable inside container to toggle watchdog services and other debugging features
- Add service for cube fight
- Fix persistant logging. Attach to new docker volume
- Seperate media volume into seperate directories for each micro service (EX: Art Juggle will get different directory than Skyball Strikers)
- Add backup service to backup microservice data, and optionally move to additional external/network drive periodically

Docker: 
- Finish configuring volume mounts for temp files
- Make sure that docker-yaml is cross platform by using env variables for large disk mount points
- Make docker-yaml use env variables to toggle dev mode (mounted rather than copied config files, watchdog, and setting debug env var inside containers), rather than using two seperate yaml config files.
- Add compatibility to serve through AWS and Kubernetes?
    - Kubernetes for production would make easier to deploy on other platforms


General:
- Finish README
- Finish integration testing suite
- Integrate plugin system (for example make it easy to plug and play new api endpoints just by dropping in a new directory)
- Switch to automatic certificate renewal